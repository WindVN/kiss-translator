// 轻量检测走 detectFast，不拉入翻译 API 栈；此处只 mock 以防浏览器检测依赖。
jest.mock("./detectFast", () => ({
  detectLangFast: jest.fn(async () => ""),
}));

import {
  AUTO_TRANSLATE_LANG_NAMES,
  detectPageLanguage,
  filterLanguagesByName,
  shouldAutoTranslateLanguage,
} from "./autoTranslateLangs";

describe("auto translate by language name", () => {
  test("lists names only, never codes", () => {
    const english = AUTO_TRANSLATE_LANG_NAMES.find(({ code }) => code === "en");
    expect(english).toEqual({ code: "en", name: "English" });
    expect(
      AUTO_TRANSLATE_LANG_NAMES.every(
        ({ name }) =>
          typeof name === "string" && !/^[a-z]{2}(-[A-Z]{2})?$/.test(name)
      )
    ).toBe(true);
  });

  test("search matches names only, not codes", () => {
    expect(
      filterLanguagesByName(AUTO_TRANSLATE_LANG_NAMES, "japan").map(
        ({ code }) => code
      )
    ).toEqual(["ja"]);
    expect(
      filterLanguagesByName(AUTO_TRANSLATE_LANG_NAMES, "viet").map(
        ({ code }) => code
      )
    ).toEqual(["vi"]);
    // "zh" 是代码，不是名称：按名称搜索不应命中中文。
    expect(filterLanguagesByName(AUTO_TRANSLATE_LANG_NAMES, "zh")).toEqual([]);
    expect(
      filterLanguagesByName(AUTO_TRANSLATE_LANG_NAMES, "  ENGLISH  ").map(
        ({ code }) => code
      )
    ).toEqual(["en"]);
    expect(filterLanguagesByName(AUTO_TRANSLATE_LANG_NAMES, "")).toBe(
      AUTO_TRANSLATE_LANG_NAMES
    );
  });

  test("shouldAutoTranslateLanguage respects the switch, the list and the target", () => {
    const enabled = { enabled: true, langs: { en: true, ja: false } };
    expect(shouldAutoTranslateLanguage(enabled, "en-US", "zh-CN")).toBe(true);
    expect(shouldAutoTranslateLanguage(enabled, "en", "en")).toBe(false);
    expect(shouldAutoTranslateLanguage(enabled, "ja", "zh-CN")).toBe(false);
    expect(shouldAutoTranslateLanguage(enabled, "fr", "zh-CN")).toBe(false);
    expect(
      shouldAutoTranslateLanguage(
        { enabled: false, langs: { en: true } },
        "en",
        "zh-CN"
      )
    ).toBe(false);
    expect(shouldAutoTranslateLanguage(enabled, "", "zh-CN")).toBe(false);
    // 简繁中文按 translateVariants 判定：默认算不同语言。
    expect(
      shouldAutoTranslateLanguage(
        { enabled: true, langs: { "zh-TW": true } },
        "zh-TW",
        "zh-CN",
        true
      )
    ).toBe(true);
    expect(
      shouldAutoTranslateLanguage(
        { enabled: true, langs: { "zh-TW": true } },
        "zh-TW",
        "zh-CN",
        false
      )
    ).toBe(false);
  });

  test("detectPageLanguage prefers <html lang>", async () => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = "en-US";
    try {
      await expect(detectPageLanguage({})).resolves.toBe("en");
    } finally {
      document.documentElement.lang = previous;
    }
  });
});
