import { loadOrFetchSubRules, mergeBuiltinSubRules } from "./subRules";
import { BUILTIN_RULES } from "../config/rules";
import {
  getSubRules,
  setSubRules,
  getSyncWithDefault,
  putSync,
} from "./storage";
import { apiFetch } from "../apis";

jest.mock("./storage", () => ({
  getSyncWithDefault: jest.fn(),
  putSync: jest.fn(),
  setSubRules: jest.fn(),
  getSubRules: jest.fn(),
}));

jest.mock("../apis", () => ({
  apiFetch: jest.fn(),
}));

jest.mock("./sync", () => ({
  trySyncRules: jest.fn(),
}));

jest.mock("./log", () =>
  jest.requireActual("../testUtils/scopedLogMock").withScopedLogMock(
    (() => ({
      kissLog: jest.fn(),
      LogLevel: {
        INFO: { value: 3 },
      },
    }))()
  )
);

const UPSTREAM_URL = "https://fishjar.github.io/kiss-rules/kiss-rules_v2.json";
// 上游订阅里没有闲鱼规则：模拟本仓库新增站点规则后、
// 已安装扩展的缓存与上游同步结果。
const UPSTREAM_RULES = [
  { pattern: "://example.com/", selector: "p" },
  { pattern: "://news.example.org/", selector: "article" },
];

const GOOFISH_PATTERN =
  "://goofish.com/, ://www.goofish.com/, ://h5.m.goofish.com/, ://xianyu.taobao.com/";

beforeEach(() => {
  jest.clearAllMocks();
  getSubRules.mockResolvedValue(null);
  setSubRules.mockResolvedValue(undefined);
  getSyncWithDefault.mockResolvedValue({});
  putSync.mockResolvedValue(undefined);
  apiFetch.mockResolvedValue(UPSTREAM_RULES);
});

describe("mergeBuiltinSubRules", () => {
  test("puts fork rules first even when the upstream list lacks them", () => {
    const merged = mergeBuiltinSubRules(UPSTREAM_RULES);
    const goofish = merged.find((rule) => rule.pattern === GOOFISH_PATTERN);
    expect(goofish).toBeDefined();
    expect(goofish.keepLineClamp).toBe("true");
    // 内置规则排在最前面：规则按首个匹配生效，内置规则获胜。
    expect(merged.indexOf(goofish)).toBeLessThan(
      merged.findIndex((rule) => rule.pattern === "://example.com/")
    );
    // 上游其余条目原样保留。
    expect(merged.map((rule) => rule.pattern)).toContain(
      "://news.example.org/"
    );
  });

  test("drops upstream entries with the same pattern string as a fork rule", () => {
    const merged = mergeBuiltinSubRules([
      { pattern: GOOFISH_PATTERN, keepLineClamp: "false" },
      ...UPSTREAM_RULES,
    ]);
    const goofish = merged.filter((rule) => rule.pattern === GOOFISH_PATTERN);
    expect(goofish).toHaveLength(1);
    expect(goofish[0].keepLineClamp).toBe("true");
  });

  test("tolerates a missing upstream list", () => {
    expect(mergeBuiltinSubRules()).toEqual(BUILTIN_RULES);
    expect(mergeBuiltinSubRules(null)).toEqual(BUILTIN_RULES);
  });
});

describe("loadOrFetchSubRules", () => {
  test("fork rules apply from the cache even when the cache lacks them", async () => {
    // 模拟已安装扩展的旧缓存：只有上游规则，没有内置的闲鱼规则。
    getSubRules.mockResolvedValue(UPSTREAM_RULES);
    const rules = await loadOrFetchSubRules(UPSTREAM_URL);
    const goofish = rules.find((rule) => rule.pattern === GOOFISH_PATTERN);
    expect(goofish).toBeDefined();
    expect(goofish.keepLineClamp).toBe("true");
    expect(apiFetch).not.toHaveBeenCalled();
  });

  test("fork rules apply after an upstream sync overwrites the cache", async () => {
    // 模拟 24 小时同步后缓存被上游规则覆盖：仍只有上游规则。
    getSubRules.mockResolvedValue(UPSTREAM_RULES);
    const rules = await loadOrFetchSubRules(UPSTREAM_URL);
    expect(
      rules.find((rule) => rule.pattern === GOOFISH_PATTERN)
    ).toBeDefined();
  });

  test("fork rules apply when the cache is empty and rules come from the network", async () => {
    getSubRules.mockResolvedValue(null);
    const rules = await loadOrFetchSubRules(UPSTREAM_URL);
    expect(apiFetch).toHaveBeenCalledWith(UPSTREAM_URL);
    const goofish = rules.find((rule) => rule.pattern === GOOFISH_PATTERN);
    expect(goofish).toBeDefined();
    expect(goofish.keepLineClamp).toBe("true");
    // 缓存写入的仍是上游原样：内置规则只在读取时合并，不污染订阅缓存。
    expect(setSubRules).toHaveBeenCalledWith(
      UPSTREAM_URL,
      expect.arrayContaining([
        expect.objectContaining({ pattern: "://example.com/" }),
      ])
    );
    expect(
      setSubRules.mock.calls[0][1].some(
        (rule) => rule.pattern === GOOFISH_PATTERN
      )
    ).toBe(false);
  });
});
