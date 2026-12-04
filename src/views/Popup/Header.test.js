/* eslint-disable testing-library/no-unnecessary-act */
import { act } from "react";
import { createRoot } from "react-dom/client";
import Header from "./Header";
import { REVIEW_URL, SUPPORT_URL } from "./supportLinks";
import { useI18n } from "../../hooks/I18n";
import { newI18n } from "../../config/i18n";
import { openFileTranslatePage } from "../../libs/navigation";
import { sendTabMsg } from "../../libs/msg";
import { checkScreenshotSupport } from "../../libs/imageTranslate/screenshotSupport";
import { MSG_IMAGE_SCREENSHOT } from "../../config/msg";

jest.mock("../../libs/navigation", () => ({
  openFileTranslatePage: jest.fn(),
}));
jest.mock("../../libs/client", () => ({ isExt: true }));

jest.mock("../../libs/imageTranslate/screenshotSupport", () => ({
  checkScreenshotSupport: jest.fn(async () => true),
}));
jest.mock("../../libs/msg", () => ({ sendTabMsg: jest.fn(async () => {}) }));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

jest.mock("../../hooks/I18n", () => ({
  useI18n: jest.fn(() => (key) => key),
}));

jest.mock("../../components/Logo", () => () => null);

describe("Popup Header more menu", () => {
  let container;
  let root;
  let originalWindowOpen;

  beforeEach(() => {
    checkScreenshotSupport.mockResolvedValue(true);
    sendTabMsg.mockResolvedValue(undefined);
    useI18n.mockImplementation(() => (key) => key);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    originalWindowOpen = window.open;
    window.open = jest.fn();
  });

  afterEach(() => {
    act(() => root.unmount());
    document.body.innerHTML = "";
    window.open = originalWindowOpen;
  });

  const openMoreMenu = (scope = document) =>
    act(() => scope.querySelector('[aria-label="popup_more_actions"]').click());

  const moreMenuItems = (scope = document.body) => [
    ...scope.querySelectorAll('[role="menuitem"]'),
  ];

  test("places settings, more and close in the content header", () => {
    const openSettings = jest.fn();
    const onClose = jest.fn();
    act(() =>
      root.render(<Header onClose={onClose} openSettings={openSettings} />)
    );
    const buttons = container.querySelectorAll(
      ".kt-popup-header__actions button"
    );
    expect(
      Array.from(buttons, (button) => button.getAttribute("aria-label"))
    ).toEqual(["setting", "popup_more_actions", "close"]);
    act(() => buttons[0].click());
    expect(openSettings).toHaveBeenCalledTimes(1);
    act(() => buttons[2].click());
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("keeps the content more menu inside its shadow theme root", () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    const themeRoot = document.createElement("div");
    themeRoot.className = "kt-m3-root";
    shadow.appendChild(themeRoot);
    act(() => root.unmount());
    root = createRoot(themeRoot);
    act(() =>
      root.render(<Header onClose={jest.fn()} openSettings={jest.fn()} />)
    );
    const more = themeRoot.querySelector('[aria-label="popup_more_actions"]');
    act(() => more.click());
    const items = shadow.querySelectorAll('[role="menuitem"]');
    // 内容态无“在新窗口打开”项：文件、截图、评价、赞助四项。
    expect(items).toHaveLength(4);
    expect(document.body.querySelector('[role="menuitem"]')).toBeNull();
    act(() => items[2].click());
    expect(window.open).toHaveBeenCalledWith(
      REVIEW_URL,
      "_blank",
      "noopener,noreferrer"
    );
    expect(shadow.querySelector('[role="menuitem"]')).toBeNull();
    expect(shadow.activeElement).toBe(more);
  });

  test("unsupported screenshot leaves popup open", async () => {
    const {
      checkScreenshotSupport,
    } = require("../../libs/imageTranslate/screenshotSupport");
    const { sendTabMsg } = require("../../libs/msg");
    checkScreenshotSupport.mockResolvedValueOnce(false);
    const close = jest.spyOn(window, "close").mockImplementation(() => {});
    sendTabMsg.mockClear();
    act(() => root.render(<Header />));
    openMoreMenu();
    await act(async () =>
      document.body
        .querySelector('[aria-label="image_screenshot_translate"]')
        .click()
    );
    expect(sendTabMsg).not.toHaveBeenCalled();
    expect(close).not.toHaveBeenCalled();
    close.mockRestore();
  });

  test("localizes the screenshot menu item and accessible name in English", () => {
    useI18n.mockReturnValue(newI18n("en"));
    act(() => root.render(<Header />));
    act(() => document.querySelector('[aria-label="More actions"]').click());
    const item = document.body.querySelector(
      '[aria-label="Screenshot Translate"]'
    );
    expect(item).not.toBeNull();
    expect(item.title).toBe("Screenshot Translate");
  });

  test.each([false, true])(
    "opens file translation from the more menu (content: %s)",
    async (isContent) => {
      openFileTranslatePage.mockClear();
      act(() =>
        root.render(<Header onClose={isContent ? jest.fn() : undefined} />)
      );
      openMoreMenu();
      await act(async () =>
        document.body
          .querySelector('[aria-label="file_translate_title"]')
          .click()
      );
      expect(openFileTranslatePage).toHaveBeenCalledTimes(1);
    }
  );

  test("closes the content panel before dispatching screenshot translation locally", async () => {
    const onClose = jest.fn();
    const processActions = jest.fn(() => {
      expect(onClose).toHaveBeenCalledTimes(1);
    });
    const close = jest.spyOn(window, "close").mockImplementation(() => {});
    sendTabMsg.mockClear();
    act(() =>
      root.render(<Header onClose={onClose} processActions={processActions} />)
    );
    openMoreMenu();
    await act(async () =>
      document.body
        .querySelector('[aria-label="image_screenshot_translate"]')
        .click()
    );
    expect(processActions).toHaveBeenCalledWith({
      action: MSG_IMAGE_SCREENSHOT,
    });
    expect(sendTabMsg).not.toHaveBeenCalled();
    expect(close).not.toHaveBeenCalled();
    close.mockRestore();
  });

  test("keeps the content panel open when screenshot translation is unsupported", async () => {
    const onClose = jest.fn();
    const processActions = jest.fn();
    checkScreenshotSupport.mockResolvedValueOnce(false);
    act(() =>
      root.render(<Header onClose={onClose} processActions={processActions} />)
    );
    openMoreMenu();
    await act(async () =>
      document.body
        .querySelector('[aria-label="image_screenshot_translate"]')
        .click()
    );
    expect(onClose).not.toHaveBeenCalled();
    expect(processActions).not.toHaveBeenCalled();
  });

  test("dispatches popup screenshot translation to the tab and closes the popup", async () => {
    sendTabMsg.mockClear();
    const close = jest.spyOn(window, "close").mockImplementation(() => {});
    act(() => root.render(<Header />));
    openMoreMenu();
    await act(async () =>
      document.body
        .querySelector('[aria-label="image_screenshot_translate"]')
        .click()
    );
    expect(sendTabMsg).toHaveBeenCalledWith(MSG_IMAGE_SCREENSHOT);
    expect(close).toHaveBeenCalledTimes(1);
    close.mockRestore();
  });

  test("orders the more menu after settings: file, screenshot, separate window, review, support", () => {
    act(() => {
      root.render(
        <Header openSeparateWindow={jest.fn()} openSettings={jest.fn()} />
      );
    });

    const actions = container.querySelectorAll(
      ".kt-popup-header__actions button"
    );
    expect(
      Array.from(actions, (button) => button.getAttribute("aria-label"))
    ).toEqual(["setting", "popup_more_actions"]);
    const settings = container.querySelector('[aria-label="setting"]');
    const more = container.querySelector('[aria-label="popup_more_actions"]');
    expect(settings.compareDocumentPosition(more)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING
    );

    openMoreMenu();
    expect(
      moreMenuItems().map((item) => item.getAttribute("aria-label"))
    ).toEqual([
      "file_translate_title",
      "image_screenshot_translate",
      "open_separate_window",
      "comment_support",
      "appreciate_support",
    ]);
  });

  test("keeps review and sponsorship actions in the anchored more menu", () => {
    act(() => {
      root.render(
        <Header openSeparateWindow={jest.fn()} openSettings={jest.fn()} />
      );
    });

    openMoreMenu();
    const menuItems = moreMenuItems();
    expect(menuItems).toHaveLength(5);
    expect(menuItems[3].textContent).toContain("comment_support");
    expect(menuItems[4].textContent).toContain("appreciate_support");

    act(() => menuItems[4].click());
    expect(window.open).toHaveBeenCalledWith(
      SUPPORT_URL,
      "_blank",
      "noopener,noreferrer"
    );
  });

  test("opens the upstream store review page", () => {
    act(() => {
      root.render(
        <Header openSeparateWindow={jest.fn()} openSettings={jest.fn()} />
      );
    });

    expect(container.querySelector(".kt-popup-brand-button").title).toBe(
      `${process.env.REACT_APP_NAME || "KISS Translator"} v${process.env.REACT_APP_VERSION}`
    );
    openMoreMenu();
    act(() =>
      document.body.querySelector('[aria-label="comment_support"]').click()
    );

    expect(window.open).toHaveBeenCalledWith(
      REVIEW_URL,
      "_blank",
      "noopener,noreferrer"
    );
  });

  test("opens homepage when brand logo is clicked", () => {
    act(() => {
      root.render(<Header />);
    });

    const brandBtn = container.querySelector(".kt-popup-brand-button");
    expect(brandBtn).not.toBeNull();
    act(() => brandBtn.click());

    expect(window.open).toHaveBeenCalledWith(
      process.env.REACT_APP_SITEURL,
      "_blank",
      "noopener,noreferrer"
    );
  });

  test("collapses to a close button when hosted in the page", () => {
    const onClose = jest.fn();
    act(() => root.render(<Header onClose={onClose} />));

    const close = container.querySelector('[aria-label="close"]');
    expect(close).not.toBeNull();
    expect(
      container.querySelector('[aria-label="open_separate_window"]')
    ).toBeNull();

    act(() => close.click());
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("embeds the existing tab controls beside the logo", () => {
    act(() => {
      root.render(
        <Header>
          <div role="tablist">
            <button role="tab">Page translation</button>
            <button role="tab">Text translation</button>
          </div>
        </Header>
      );
    });

    expect(
      container.querySelector(".kt-popup-header [role='tablist']")
    ).not.toBeNull();
    expect(container.querySelector(".kt-popup-header__identity")).toBeNull();
  });

  test("keeps feature controls outside the header actions", () => {
    act(() => {
      root.render(
        <Header
          setting={{
            tranboxSetting: { transOpen: true },
            mouseHoverSetting: { useMouseHover: true },
            inputRule: { transOpen: false },
          }}
          capabilities={{
            selectionTranslation: true,
            hoverTranslation: true,
            inputTranslation: true,
          }}
        />
      );
    });

    expect(
      container.querySelectorAll(".kt-popup-header__actions button")
    ).toHaveLength(2);
    // 文件/截图已收进 "…" 菜单，不再直接挂在顶栏。
    expect(
      container.querySelector('[aria-label="image_screenshot_translate"]')
    ).toBeNull();
    openMoreMenu();
    expect(
      document.body.querySelector('[aria-label="image_screenshot_translate"]')
    ).not.toBeNull();
    expect(container.querySelector(".kt-popup-header__global")).toBeNull();
    expect(container.querySelector(".kt-popup-header__badge")).toBeNull();
    expect(document.querySelector("#kt-popup-global-menu")).toBeNull();
    expect(
      container.querySelector('[aria-label="popup_global_features"]')
    ).toBeNull();
  });
});
