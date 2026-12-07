import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const liveOrigin = "https://tsumitate-timemachine.com";

export function sitemapPaths(xml, origin = liveOrigin) {
  const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(([, value]) => value.trim());
  if (!urls.length) throw new Error("live sitemap has no URLs");
  const paths = urls.map(value => {
    const url = new URL(value);
    if (url.origin !== origin || url.search || url.hash) throw new Error(`unexpected live sitemap URL: ${value}`);
    return url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
  });
  if (new Set(paths).size !== paths.length) throw new Error("duplicate live sitemap path");
  return paths;
}

export function createApprovalEvidence(manifest, liveXml, candidateSha, hostingBaseline = null) {
  if (!/^[0-9a-f]{40}$/.test(candidateSha)) throw new Error("candidate SHA must be a full commit SHA");
  if (manifest.purpose !== "unpublished-independent-calculator-release-candidate" ||
      manifest.requiresOwnerApproval !== true || manifest.noHistoricalSeries !== true) {
    throw new Error("unexpected independent candidate manifest");
  }
  if (!/^https:\/\/tsumitate-plan\.[a-z0-9-]+\.workers\.dev$/.test(manifest.origin)) {
    throw new Error("candidate requires a dedicated workers.dev origin without DNS changes");
  }
  const livePaths = sitemapPaths(liveXml);
  const candidatePaths = manifest.routes.map(route => route.endsWith("/") ? route : `${route}/`);
  if (new Set(candidatePaths).size !== candidatePaths.length) throw new Error("duplicate candidate path");
  const liveSet = new Set(livePaths);
  const newPaths = candidatePaths.filter(path => !liveSet.has(path));
  const alreadyLivePaths = candidatePaths.filter(path => liveSet.has(path));
  if (hostingBaseline) {
    if (hostingBaseline.schemaVersion !== 1 || hostingBaseline.origin !== liveOrigin ||
        hostingBaseline.alias !== new URL(liveOrigin).hostname ||
        !/^dpl_[A-Za-z0-9]+$/.test(hostingBaseline.deploymentId) ||
        hostingBaseline.deploymentState !== "READY" || hostingBaseline.deploymentTarget !== "production") {
      throw new Error("unexpected production hosting baseline");
    }
    if (hostingBaseline.deploymentSource === "cli" && hostingBaseline.sourceSha !== null) {
      throw new Error("CLI deployment source SHA must not be inferred");
    }
    if (hostingBaseline.deploymentSource === "git" &&
        (!/^[0-9a-f]{40}$/.test(hostingBaseline.sourceSha) || hostingBaseline.sourceShaStatus !== "VERIFIED_GIT_SOURCE")) {
      throw new Error("Git deployment requires a verified full source SHA");
    }
  }
  return {
    generatedAt: new Date().toISOString(),
    production: {
      origin: liveOrigin,
      urlCount: livePaths.length,
      deploymentId: hostingBaseline?.deploymentId ?? "UNVERIFIED",
      deploymentSource: hostingBaseline?.deploymentSource ?? "UNVERIFIED",
      sourceSha: hostingBaseline ? hostingBaseline.sourceSha : "UNVERIFIED",
      sourceShaStatus: hostingBaseline?.sourceShaStatus ?? "UNVERIFIED",
      baselineVerifiedDate: hostingBaseline?.verifiedDate ?? null,
    },
    candidate: {
      sha: candidateSha,
      origin: manifest.origin,
      routeCount: candidatePaths.length,
      routes: candidatePaths,
      newPaths,
      alreadyLivePaths,
      noHistoricalSeries: true,
    },
    approvalState: "OWNER_APPROVAL_REQUIRED",
    publicationPerformed: false,
    indexingPerformed: false,
    productionBlockers: [
      hostingBaseline ? "reconfirm the live alias still points to the recorded rollback deployment immediately before release" : "record the current hosting deployment and source SHA before release",
      "approve a no-cost commercial-compatible hosting/origin integration without an unauthorized DNS change; Vercel Hobby is prohibited for commercial publication",
      "confirm exact-head calculator, mobile and planning browser CI",
    ],
    postApprovalSequence: [
      "publish only the reviewed independent calculator artifact",
      "verify HTTP, self-canonical, robots, sitemap, assets, mobile operation and calculation boundaries",
      "submit the sitemap and only newly live important URLs through normal Search Console methods",
      "record submission separately from confirmed indexing",
    ],
  };
}

export function approvalMarkdown(evidence) {
  const p = evidence.production;
  const c = evidence.candidate;
  return `# 積立タイムマシン 段階公開承認資料\n\n` +
    `- 承認状態: **${evidence.approvalState}**\n` +
    `- 現行本番: ${p.origin} / ${p.urlCount} URL / deployment \`${p.deploymentId}\` / source ${p.deploymentSource} / source SHA ${p.sourceSha ?? p.sourceShaStatus}\n` +
    `- 段階公開候補: \`${c.sha}\` / ${c.routeCount}経路 / ${c.origin}\n` +
    `- 現行サイトマップに未掲載: ${c.newPaths.length}経路\n` +
    `- 第三者の過去実績系列: 候補へ同梱なし\n` +
    `- 本番公開・DNS変更・広告掲載・インデックス申請: 未実施\n\n` +
    `## 承認前の残件\n\n${evidence.productionBlockers.map(value => `- ${value}`).join("\n")}\n\n` +
    `## OWNER承認後の同一工程\n\n${evidence.postApprovalSequence.map((value, index) => `${index + 1}. ${value}`).join("\n")}\n`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifestFile = process.argv[2];
  const liveSitemapFile = process.argv[3];
  const candidateSha = process.argv[4];
  const outputDir = process.argv[5];
  const baselineFile = process.argv[6];
  if (!manifestFile || !liveSitemapFile || !candidateSha || !outputDir) {
    throw new Error("usage: node scripts/write-release-approval.mjs MANIFEST LIVE_SITEMAP CANDIDATE_SHA OUTPUT_DIR");
  }
  const evidence = createApprovalEvidence(
    JSON.parse(await readFile(manifestFile, "utf8")),
    await readFile(liveSitemapFile, "utf8"),
    candidateSha,
    baselineFile ? JSON.parse(await readFile(baselineFile, "utf8")) : null,
  );
  await mkdir(outputDir, { recursive: true });
  await writeFile(resolve(outputDir, "owner-approval.json"), JSON.stringify(evidence, null, 2) + "\n");
  await writeFile(resolve(outputDir, "owner-approval.md"), approvalMarkdown(evidence));
  await writeFile(resolve(outputDir, "new-indexing-urls.txt"), evidence.candidate.newPaths.map(path => evidence.candidate.origin + path).join("\n") + "\n");
  console.log(JSON.stringify({ liveUrls: evidence.production.urlCount, candidateRoutes: evidence.candidate.routeCount, newPaths: evidence.candidate.newPaths.length }));
}
