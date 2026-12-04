/**
 * @file autoTranslateLangs.js
 * @description 按检测到的页面语言自动翻译的纯逻辑。
 * 设置里以语言代码为键存储开关，但界面只按语言名称展示和搜索，
 * 永不显示代码（用户几乎不记代码，代码只会让列表变重）。
 */
import { OPT_LANGS_TO } from "../config/api";
import { isSameTranslationLanguage, normalizeLanguageCode } from "./language";
import { detectLangFast } from "./detectFast";

// 界面用的语言列表：只保留名称（"English - English" 取第一段），不含代码。
export const AUTO_TRANSLATE_LANG_NAMES = OPT_LANGS_TO.map(([code, name]) => ({
  code,
  name: name.split(" - ")[0],
}));

// 按名称子串过滤（大小写不敏感），只匹配名称，不匹配代码。
export const filterLanguagesByName = (languages, query) => {
  const keyword = (query || "").trim().toLowerCase();
  if (!keyword) return languages;
  return languages.filter((lang) => lang.name.toLowerCase().includes(keyword));
};

// 该页面语言是否在自动翻译开启列表里，且与目标语言不同。
export const shouldAutoTranslateLanguage = (
  autoTranslateLangs,
  detectedCode,
  toLang,
  translateVariants = true
) => {
  if (!autoTranslateLangs?.enabled) return false;
  const detected = normalizeLanguageCode(detectedCode);
  if (!detected) return false;
  if (!autoTranslateLangs.langs?.[detected]) return false;
  // 与目标语言相同就不翻译（简繁中文按 translateVariants 判定是否算同一种）。
  if (isSameTranslationLanguage(detected, toLang, translateVariants)) {
    return false;
  }
  return true;
};

// 检测当前页面语言：先用 <html lang>，再用标题/正文首段文本做轻量本地检测
//（detectLangFast：字符集 + 浏览器原生检测，不引入翻译 API 栈）。
export const detectPageLanguage = async () => {
  const htmlLang = normalizeLanguageCode(document?.documentElement?.lang || "");
  if (htmlLang) return htmlLang;
  const sample = (
    document?.title ||
    document?.body?.innerText?.slice(0, 500) ||
    ""
  ).trim();
  if (!sample) return "";
  try {
    return normalizeLanguageCode(await detectLangFast(sample));
  } catch {
    return "";
  }
};
