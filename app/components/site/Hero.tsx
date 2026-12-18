"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export function Hero({ campaign = false }: { campaign?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.innerWidth >= 768 || !sectionRef.current) return;
    sectionRef.current.style.minHeight = `${Math.max(window.innerHeight, 500)}px`;
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[500px] w-full flex-col overflow-hidden bg-[#0a0a0a] text-white md:min-h-screen"
    >
      {/* Background image — main subject */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-kyoto.webp"
          alt="A cherry-blossom tattoo on a shoulder, with a torii behind"
          fill
          priority
          quality={60}
          sizes="100vw"
          className="object-cover object-center scale-105"
        />
        {/* darken left side for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
      </div>

      {/* film grain */}
      <div className="absolute inset-0 z-[1] opacity-[0.06] pointer-events-none mix-blend-screen"
           style={{
             backgroundImage:
               "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.7'/></svg>\")",
           }}
      />

      {/* 冬キャンペーンの帯（ヘッダーのすぐ下・押すとチラシの節へ。キャンペーン期間だけ出る） */}
      {campaign && (
        <Link
          href="#winter-campaign"
          className="absolute inset-x-0 top-[88px] z-30 flex min-h-11 items-center justify-center gap-x-3 bg-[#c8102e] px-3 py-2 text-center text-[15px] font-bold uppercase leading-tight tracking-[0.04em] text-white transition-colors hover:bg-[#a30d25] sm:text-[15px] sm:tracking-[0.14em] md:top-[100px]"
        >
          <span className="whitespace-nowrap">Winter Campaign</span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-white/60 sm:block" />
          <span className="whitespace-nowrap">
            <span className="hidden sm:inline">3+ People = </span>
            10% Off <span className="tracking-normal">↓</span>
          </span>
        </Link>
      )}

      {/* meta corner top-left */}
      <div className={`absolute left-5 z-20 max-w-[68%] text-[10px] uppercase leading-relaxed tracking-[0.12em] text-white/70 sm:left-8 sm:max-w-none sm:text-[11px] sm:tracking-[0.24em] ${campaign ? "top-[148px] sm:top-[160px]" : "top-24 sm:top-28"}`}>
        <p>Osaka · Kyoto · Shibuya · Shinjuku</p>
        <p className="mt-1">Walk-in tattoo studio · Japan</p>
      </div>

      {/* meta corner top-right */}
      <div className={`absolute right-5 z-20 hidden max-w-[42%] text-right text-[10px] uppercase leading-relaxed tracking-[0.12em] text-white/70 sm:block sm:right-8 sm:max-w-none sm:text-[11px] sm:tracking-[0.24em] lg:right-16 ${campaign ? "top-[148px] sm:top-[160px]" : "top-24 sm:top-28"}`}>
        <p>No appointment needed</p>
        <p className="mt-1">Japanese motifs · English welcome</p>
      </div>

      {/* main headline — bottom-anchored */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-end px-5 pb-8 pt-36 sm:px-8 sm:pb-16 sm:pt-48 md:min-h-screen md:pb-28 md:pt-64"
      >
        <div className="grid grid-cols-12 gap-y-6">
          <div className="col-span-12 lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="overflow-hidden"
            >
              <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#c8102e] sm:mb-4 sm:text-xs sm:tracking-[0.32em]">
                No appointment needed
              </p>
            </motion.div>

            <h1 className="display text-[clamp(3.2rem,12vw,11.5rem)] leading-[0.84] tracking-[-0.02em] text-white">
              <motion.span
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                WALK IN
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.30, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                TODAY<span className="text-[#c8102e]">.</span>
              </motion.span>
            </h1>
            <p className="mt-4 max-w-xl text-left text-[14px] font-bold leading-relaxed tracking-[0.04em] text-white md:text-[20px]">
              Get tattooed in Japan today
            </p>
          </div>

          <div className="col-span-12 flex flex-col items-start justify-end gap-6 lg:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="max-w-xs text-left text-[13px] leading-relaxed text-white/80 md:text-[16px]"
            >
              Osaka, Kyoto, Shibuya and Shinjuku. Open 11:00–21:00. Walk in for a Japanese souvenir tattoo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="flex w-full flex-wrap items-center gap-3"
            >
              <Link href="#stores" className="btn-square btn-blood min-h-12 w-full justify-center font-bold sm:w-auto">
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M12 2.5 4.5 20.5l7.5-3.2 7.5 3.2L12 2.5Z"
                  />
                </svg>
                Find a studio
              </Link>
            </motion.div>
          </div>
        </div>

        {/* bottom rail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-8 flex min-w-0 flex-wrap items-end justify-between gap-3 text-[10px] uppercase tracking-[0.12em] text-white/50 sm:mt-12 sm:text-[11px] sm:tracking-[0.24em]"
        >
          <div className="flex shrink-0 items-center gap-3">
            <span className="block h-px w-8 bg-white/40 sm:w-12" />
            <span>Scroll</span>
          </div>
          <p className="min-w-0 text-left leading-tight sm:text-right">
            Osaka / Kyoto / Shibuya / Shinjuku
          </p>
        </motion.div>
      </div>

      {/* side vertical text — desktop only */}
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 z-10">
        <p className="vert text-[10px] tracking-[0.4em] uppercase text-white/45 select-none">
          Osaka · Kyoto · Shibuya · Shinjuku · Walk-in welcome
        </p>
      </div>
    </section>
  );
}
