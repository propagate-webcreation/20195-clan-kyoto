"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { JA_PATHS } from "../../config/ja-navigation";

export function FooterSwitch({ en, ja }: { en: ReactNode; ja: ReactNode }) {
  return JA_PATHS.includes(usePathname()) ? ja : en;
}
