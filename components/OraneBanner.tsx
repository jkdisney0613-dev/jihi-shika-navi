// 口臭セルフチェック「Orane」への誘導バナー（Orane のキャラクター）
// placement はどこに置いたバナーから来たかを Orane 側の流入経路で見分けるための値（utm_content）
import { ArrowRight } from "@/components/LineIcons";

const ORANE_URL = "https://oralcare-platform.pages.dev/";

export default function OraneBanner({ placement }: { placement: string }) {
  const href = `${ORANE_URL}?utm_source=jihi-shika-navi&utm_medium=banner&utm_content=${encodeURIComponent(placement)}`;
  return (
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
}
