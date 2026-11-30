// 口臭セルフチェック「Orane」への誘導バナー（Orane のキャラクター）
// placement はどこに置いたバナーから来たかを Orane 側の流入経路で見分けるための値（utm_content）
import { ArrowRight } from "@/components/LineIcons";

const ORANE_URL = "https://oralcare-platform.pages.dev/";

// withButton … バナーの下に、比較サイトの緑のボタンと同じ形の青いボタンを付ける（トップページ用。ボタンからの流入は utm_content に -button を付けて区別）
export default function OraneBanner({ placement, withButton = false }: { placement: string; withButton?: boolean }) {
  const link = (content: string) => `${ORANE_URL}?utm_source=jihi-shika-navi&utm_medium=banner&utm_content=${encodeURIComponent(content)}`;
  const href = link(placement);
  const banner = (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="group flex items-center gap-4 rounded-3xl border border-[#DCE8D2] bg-[#FBFCF7] py-3 pl-4 pr-6 no-underline transition hover:bg-[#F1F7EC] sm:rounded-full"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/orane/kuma-joy.webp" alt="Orane のキャラクター" width={192} height={192} loading="lazy" className="h-16 w-16 flex-none rounded-full ring-2 ring-[#DCE8D2]" />
      <span className="min-w-0 flex-1 border-l border-[#C9DDBC] pl-4">
        <span className="inline-block rounded-full bg-[#2F5B3A] px-3 py-0.5 text-xs font-bold text-white">口臭セルフチェック</span>
        <span className="mt-1 block text-lg font-bold leading-snug text-[#2F6B3A]">息のにおい、<br className="sm:hidden" />気になりませんか？</span>
        <span className="block text-sm text-[#3F4A3A]">舌の写真から口臭リスクを約30秒でチェックできる「Orane」へ</span>
      </span>
      <ArrowRight className="h-6 w-6 flex-none text-[#2F6B3A] transition group-hover:translate-x-0.5" />
    </a>
  );
  if (!withButton) return banner;
  return (
    <>
      {banner}
      <a
        href={link(`${placement}-button`)}
        target="_blank"
        rel="noopener"
        className="mx-auto mt-6 flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[#4A86E8] py-4 text-lg font-bold text-white no-underline shadow-[0_4px_0_#2F62B8] transition hover:bg-[#3D76D6]"
      >
        息のにおいをチェックしてみる
        <ArrowRight className="h-5 w-5" />
      </a>
      <p className="mt-2 text-center text-xs text-[#7A8473]">無料。舌の写真を1枚撮るだけです（Orane が開きます）。</p>
    </>
  );
}
