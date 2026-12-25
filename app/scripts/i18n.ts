import jaMessages from "../_locales/ja/messages.json";

const isJapanesePreferred = /^ja\b/i.test(navigator.languages[0] ?? "");

// 文言の取得
// chrome.i18nはブラウザの表示言語に従うため、優先言語が日本語の場合は日本語の文言を直接参照する
export function getMessage(key: string): string {
  const messages: Record<string, { message: string }> = jaMessages;
  return (
    (isJapanesePreferred && messages[key]?.message) ||
    chrome.i18n.getMessage(key)
  );
}
