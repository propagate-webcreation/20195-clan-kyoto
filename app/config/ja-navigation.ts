/** 日本語のヘッダー・フッターを出すURL */
export const JA_PATHS = ["/ja", "/osaka", "/kyoto", "/shibuya", "/shinjuku"];

/** ヘッダーの言語切替先。店舗ページでは同じ店舗のもう一方の言語へ移る。 */
export function otherLanguagePath(pathname: string): string {
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  if (pathname === "/ja") return "/";
  return JA_PATHS.includes(pathname) ? `/en${pathname}` : "/ja";
}

export const JA_NAVIGATION = [
  { href: "/ja#first", label: "はじめての方へ" },
  { href: "/ja#price", label: "料金" },
  { href: "/ja#designs", label: "デザイン" },
  { href: "/ja#flow", label: "当日の流れ" },
  { href: "/ja#stores", label: "店舗" },
  { href: "/ja#faq", label: "よくある質問" },
] as const;
