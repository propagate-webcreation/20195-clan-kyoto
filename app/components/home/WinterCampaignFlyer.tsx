"use client";

import { useState } from "react";
import { ImageDialog } from "../shared/ImageDialog";

const ALT =
  "Winter Campaign: Group discount, 3 or more people get 10% off at all locations (Tokyo, Osaka, Kyoto)";

// チラシの枠（紙の白い縁・影・赤い光）。押すと大きく開く。画像そのものは加工しない。
export function WinterCampaignFlyer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <figure className="relative mx-auto w-full max-w-[420px] md:max-w-[600px]">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="View the Winter Campaign flyer larger"
          className="group relative block w-full cursor-zoom-in bg-[#f3efe6] p-2.5 text-left shadow-[0_28px_80px_rgba(0,0,0,0.7),0_0_110px_rgba(200,16,46,0.38)] md:p-4"
        >
          {/* 先方の画像をそのまま出す（加工・再圧縮しないため next/image は使わない） */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/winter-campaign.jpg"
            alt={ALT}
            width={1086}
            height={1448}
            loading="lazy"
            className="block h-auto w-full"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-5 right-5 flex h-11 items-center bg-black/80 px-3 text-[13px] font-bold uppercase tracking-[0.14em] text-white md:bottom-7 md:right-7"
          >
            Tap to enlarge +
          </span>
        </button>
      </figure>

      <ImageDialog open={open} onClose={() => setOpen(false)} title="Winter Campaign">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/winter-campaign.jpg"
          alt={ALT}
          width={1086}
          height={1448}
          className="mx-auto mt-8 block h-auto max-h-[78dvh] w-auto max-w-full"
        />
      </ImageDialog>
    </>
  );
}
