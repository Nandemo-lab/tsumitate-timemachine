import Image from "next/image";

// Keep the adopted home illustration and its dimensions without importing
// unrelated historical-return helpers from the larger visual story module.
export default function HomeEditorialIllustration() {
  return (
    <figure className="tm-editorial-illustration" aria-labelledby="home-illustration-caption">
      <Image
        src="/images/illustrations/family-education-planning.png"
        alt="親子が貯金箱、カレンダー、学校と積立グラフを見ながら将来のお金を考えるイラスト"
        width={2048}
        height={1152}
        priority
        // The held static package contains the original asset, not the Next image API.
        unoptimized={process.env.NEXT_PUBLIC_FIXED_HELD_PREVIEW === "1"}
        sizes="(max-width: 767px) 92vw, 560px"
        className="h-auto w-full"
      />
      <figcaption id="home-illustration-caption" className="sr-only">
        目標額・期限・毎月の積立額を決め、入金する元本と不足額を確かめる流れを表しています。
      </figcaption>
    </figure>
  );
}
