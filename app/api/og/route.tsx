import { ImageResponse } from "next/og";

export const runtime = "nodejs";

// The same brand image is returned for legacy result URLs as well. Their query
// parameters must never resurrect historical fund calculations or put a user's
// financial inputs in a shareable image. Page titles/descriptions remain in
// their own metadata, while the image is a neutral visual introduction.
export async function GET() {
  return new ImageResponse(
    (
      <div style={{
        width: "1200px", height: "630px", background: "#FAFAF7", color: "#263A53",
        display: "flex", flexDirection: "column", justifyContent: "center",
        alignItems: "center", position: "relative", fontFamily: "sans-serif",
      }}>
        <div style={{ display: "flex", color: "#236B8E", fontSize: 25, fontWeight: 700, marginBottom: 36 }}>
          積立タイムマシン
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 800, textAlign: "center", lineHeight: 1.22 }}>
          目標と家計の条件を整理
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 27, color: "#56697D", textAlign: "center" }}>
          自分で決めた金額と期限から、資金計画を確かめる
        </div>
        <div style={{
          display: "flex", position: "absolute", bottom: 42, left: 72, right: 72,
          borderTop: "1px solid #D9E3E8", paddingTop: 20, justifyContent: "space-between",
          fontSize: 18, color: "#56697D",
        }}>
          <span>出典と計算条件を各ページに表示</span>
          <span>tsumitate-timemachine.com</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
