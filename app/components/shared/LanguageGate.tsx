"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { rememberLanguage } from "../../config/language-gate";

function closeGate(language: "ja" | "en") {
  rememberLanguage(language);
  delete document.documentElement.dataset.gate;
}

/**
 * 初回アクセス時の言語選択。独立したURLは持たず、トップ（/）の上に重ねて出す。
 * 表示の判定は layout.tsx の GATE_SCRIPT が描画前に行う（html[data-gate=open]）。
 */
export function LanguageGate() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (document.documentElement.dataset.gate !== "open") return;
    const choices = Array.from(
      ref.current?.querySelectorAll<HTMLElement>("a, button") ?? [],
    );
    choices[0]?.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.documentElement.dataset.gate !== "open") return;
      if (event.key === "Escape") closeGate("en");
      if (event.key !== "Tab") return;
      event.preventDefault();
      const next = document.activeElement === choices[0] ? 1 : 0;
      choices[next]?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      delete document.documentElement.dataset.gate;
    };
  }, []);

  const panel =
    "group relative flex min-h-0 flex-1 items-end overflow-hidden text-left text-white focus-visible:outline-offset-[-8px]";
  const label = "relative block w-full px-6 pb-8 sm:px-10 md:pb-16";

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="言語を選択 / Choose your language"
      className="fixed inset-0 z-[95] hidden flex-col bg-[#0a0a0a] md:flex-row [html[data-gate=open]_&]:flex"
    >
      <Link
        href="/ja"
        lang="ja"
        onClick={() => closeGate("ja")}
        className={panel}
      >
        <Image
          src="/images/work-sakura.webp"
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[50%_35%]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-[#16233f] via-[#16233f]/50 to-[#16233f]/10" />
        <span className={label}>
          <span className="block font-[family-name:var(--font-jp)] text-[28px] font-bold leading-snug md:text-[46px]">
            日本人のお客様
          </span>
          <span className="mt-2 block font-[family-name:var(--font-jp)] text-[15px] leading-relaxed md:text-[18px]">
            日本語のページへ進む
          </span>
        </span>
      </Link>
      <button type="button" onClick={() => closeGate("en")} className={panel}>
        <Image
          src="/images/hero-kyoto.webp"
          alt=""
          fill
          quality={60}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[75%_50%]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/10" />
        <span className={label}>
          <span className="display block text-[36px] leading-none md:text-[60px]">
            International Visitors
          </span>
          <span className="mt-3 block text-[15px] leading-relaxed md:text-[18px]">
            Continue in English
          </span>
        </span>
      </button>
    </div>
  );
}
