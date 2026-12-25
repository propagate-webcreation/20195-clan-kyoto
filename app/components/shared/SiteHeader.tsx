"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION } from "../../config/studios";
import {
  JA_NAVIGATION,
  JA_PATHS,
  otherLanguagePath,
} from "../../config/ja-navigation";
import { rememberLanguage } from "../../config/language-gate";

export function SiteHeader() {
  const pathname = usePathname();
  return <HeaderContents key={pathname} pathname={pathname} />;
}

function HeaderContents({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const ja = JA_PATHS.includes(pathname);
  const navigation = ja ? JA_NAVIGATION : NAVIGATION;
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() =>
      menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus(),
    );
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (event.key !== "Tab") return;
      const links = Array.from(
        menuRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
      );
      const first = buttonRef.current;
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = oldOverflow;
      cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);
  return (
    <>
      <a href="#main-content" className="skip-link">
        {ja ? "本文へ移動" : "Skip to content"}
      </a>
      <header
        lang={ja ? "ja" : undefined}
        className="fixed top-0 inset-x-0 z-50 bg-[#0a0a0a] px-5 py-2 sm:px-8"
      >
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-5">
          <Link href={ja ? "/ja" : "/"} className="inline-flex shrink-0 items-center">
            <Image
              src="/images/site-logo.png"
              alt="WALK-IN TATTOO STUDIO JAPAN"
              width={888}
              height={751}
              priority
              className="h-[72px] w-auto md:h-[84px]"
            />
          </Link>
          <nav
            aria-label={ja ? "メイン" : "Main"}
            className="hidden xl:flex items-center gap-7 text-white"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`site-nav-link ${ja ? "font-[family-name:var(--font-jp)] text-[14px] font-bold" : "text-[11px] tracking-[0.12em] uppercase"} hover:text-[#c8102e] transition-colors ${pathname === item.href ? "is-current text-[#c8102e]" : ""}`}
              >
                <span className="block">{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href={otherLanguagePath(pathname)}
              lang={ja ? "en" : "ja"}
              onClick={() => rememberLanguage(ja ? "en" : "ja")}
              className="inline-flex min-h-11 items-center px-1 text-[14px] font-bold text-white underline underline-offset-4 hover:text-[#c8102e]"
            >
              {ja ? "English" : "日本語"}
            </Link>
            <Link
              href={ja ? "/ja#stores" : "/#stores"}
              className={`hidden min-h-11 items-center gap-2 border border-white px-4 py-2 text-white hover:bg-white hover:text-black md:inline-flex ${ja ? "font-[family-name:var(--font-jp)] text-[14px] font-bold" : "text-[11px] uppercase tracking-[0.12em]"}`}
            >
              {ja ? "店舗を選ぶ" : "Find a studio"}
              <span className="block h-1.5 w-1.5 rounded-full bg-[#c8102e]" />
            </Link>
            <button
              ref={buttonRef}
              type="button"
              aria-label={
                ja
                  ? open
                    ? "メニューを閉じる"
                    : "メニューを開く"
                  : open
                    ? "Close menu"
                    : "Open menu"
              }
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
              className="xl:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5"
            >
              <span
                className={`block w-6 h-px bg-white transition-transform ${open ? "rotate-45 translate-y-[7px]" : ""}`}
              />
              <span
                className={`block w-6 h-px bg-white ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block w-6 h-px bg-white transition-transform ${open ? "-rotate-45 -translate-y-[7px]" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>
      <div
        ref={menuRef}
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 bg-[#0a0a0a] xl:hidden transition-[transform,visibility] duration-300 ${open ? "translate-y-0 visible" : "-translate-y-full invisible"}`}
      >
        <div className="h-full overflow-y-auto px-6 pt-28 pb-10">
          <nav aria-label={ja ? "モバイル" : "Mobile"} lang={ja ? "ja" : undefined}>
            {navigation.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                style={{
                  transitionDelay: open ? `${100 + i * 55}ms` : "0ms",
                }}
                className={`border-b border-white/15 py-4 flex items-center gap-4 transition-[opacity,transform] duration-500 ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
              >
                {ja ? null : (
                  <span className="text-xs text-[#c8102e]">0{i + 1}</span>
                )}
                <span>
                  <span
                    className={`block ${ja ? "font-[family-name:var(--font-jp)] text-[20px] font-bold text-white" : "display text-[clamp(1.9rem,6vw,3rem)]"} ${pathname === item.href ? "text-[#c8102e]" : ""}`}
                  >
                    {item.label.toUpperCase()}
                  </span>
                </span>
              </Link>
            ))}
          </nav>
          <p className="eyebrow text-white/50 mt-8">
            {ja
              ? "大阪・京都・渋谷・新宿"
              : "Osaka · Kyoto · Shibuya · Shinjuku"}
          </p>
        </div>
      </div>
    </>
  );
}
