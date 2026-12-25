const STORAGE_KEY = "visitor-language";

export function rememberLanguage(language: "ja" | "en") {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // 保存できないブラウザ（プライベートモード等）では、次回も選択画面が出るだけ。
  }
}

/** トップに初めて来たときだけ選択画面を開く。店舗や相談フォームへの直リンクでは出さない。 */
export const GATE_SCRIPT = `try{var q=new URLSearchParams(location.search);if(location.pathname==="/"&&!location.hash&&!q.has("studio")&&!q.has("motif")&&!q.has("purpose")&&!localStorage.getItem("${STORAGE_KEY}"))document.documentElement.dataset.gate="open"}catch(e){}`;
