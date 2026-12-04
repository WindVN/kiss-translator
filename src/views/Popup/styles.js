export const POPUP_STYLES = String.raw`
.kt-popup-shell {
  position: relative;
  width: 380px;
  /* Chrome measures this document from a minimal initial viewport. Expose its
     natural size and let the document own scrolling after native clamping. */
  max-width: none;
  min-width: 0;
  max-height: none;
  overflow: visible;
  background: var(--kt-popup-shell-bg);
  color: var(--kt-on);
  --kt-popup-muted: #5F6368;
  --kt-popup-focus: #0d9488;
  --kt-popup-translated-text: var(--kt-onpric);
  --kt-popup-danger-hover: var(--kt-errc);
  /* 液态玻璃令牌：深色默认；浅色覆盖见下方 .kt-m3-root[data-theme="light"] 块。
     次要/暗淡/发丝线由 --kt-on 经 color-mix 派生，深浅两域自适应，无需分写。 */
  --kt-popup-ease: cubic-bezier(.32,.72,0,1);
  --kt-popup-accent: #9fe6d8;
  --kt-popup-accent-ink: #9fe6d8;
  --kt-popup-secondary: color-mix(in srgb, var(--kt-on) 62%, transparent);
  --kt-popup-dim: color-mix(in srgb, var(--kt-on) 38%, transparent);
  --kt-popup-hair: color-mix(in srgb, var(--kt-on) 9%, transparent);
  --kt-popup-shell-bg: #09090b;
  --kt-popup-glass: linear-gradient(135deg, rgba(255,255,255,.17), rgba(255,255,255,.04) 50%, rgba(255,255,255,.07));
  --kt-popup-glass-hi: inset 1px 1px 0 rgba(255,255,255,.36), inset -1px -1px 0 rgba(255,255,255,.08);
  --kt-popup-shadow: 0 12px 28px -16px rgba(0,0,0,.55);
  --kt-popup-pill-bg: #f4f4f5;
  --kt-popup-pill-ink: #09090b;
}

.kt-m3-root[data-theme="dark"] .kt-popup-shell,
.kt-m3-root[data-theme="dark"] .kt-popup-menu,
.kt-m3-root[data-theme="dark"] .kt-popup-language-menu,
.kt-m3-root[data-theme="dark"] .kt-popup-language-menu .MuiMenuItem-root {
  --kt-popup-muted: var(--kt-onv);
}

.kt-m3-root[data-theme="light"] .kt-popup-shell {
  --kt-popup-shell-bg: var(--kt-sf0);
  --kt-popup-glass: linear-gradient(135deg, rgba(0,0,0,.05), rgba(0,0,0,.015) 50%, rgba(0,0,0,.035));
  --kt-popup-glass-hi: inset 1px 1px 0 rgba(255,255,255,.85), inset -1px -1px 0 rgba(0,0,0,.04);
  --kt-popup-shadow: 0 12px 28px -16px rgba(0,0,0,.18);
  --kt-popup-accent-ink: #0f766e;
  --kt-popup-pill-bg: #18181b;
  --kt-popup-pill-ink: #fafafa;
}

/* 极淡的径向色彩光晕，衬在壳背景之上、内容之下；浅色域同步收淡。 */
.kt-popup-shell::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(40% 30% at 85% 8%, rgba(159,230,216,.14), transparent 70%),
    radial-gradient(45% 32% at 6% 40%, rgba(110,80,255,.16), transparent 70%),
    radial-gradient(48% 32% at 92% 75%, rgba(0,170,220,.12), transparent 70%);
}
.kt-m3-root[data-theme="light"] .kt-popup-shell::before {
  background:
    radial-gradient(40% 30% at 85% 8%, rgba(159,230,216,.10), transparent 70%),
    radial-gradient(45% 32% at 6% 40%, rgba(110,80,255,.07), transparent 70%),
    radial-gradient(48% 32% at 92% 75%, rgba(0,170,220,.07), transparent 70%);
}

/* The initial focus guard targets the shell without drawing a control ring. */
.kt-popup-shell:focus,
.kt-popup-shell:focus-visible { outline: none; }

/* The native window owns the frame; translation uses the available canvas. */
.kt-popup-shell--window {
  width: 100%;
  min-width: 0;
  min-height: 100dvh;
  max-height: none;
  overflow: visible;
}

.kt-popup-shell--window .kt-popup-text-panel,
.kt-popup-shell--window .kt-popup-loading {
  width: 100%;
  min-width: 0;
  margin: 0;
}

.kt-popup-shell--window .kt-popup-text-panel { min-height: 100dvh; display: flex; flex-direction: column; }
.kt-popup-shell--window .kt-translation-panel,
.kt-popup-shell--window .kt-translation-panel__body,
.kt-popup-shell--window .kt-tranbox-content,
.kt-popup-shell--window .kt-tranbox-content > .MuiStack-root { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.kt-popup-shell--window .kt-popup-text-panel--minimal .kt-tranbox-content { container-type: normal; padding-bottom: 60px !important; }
.kt-popup-shell--window .kt-popup-text-panel--minimal .kt-translation-config-actions { position: fixed; right: 10px; bottom: 10px; z-index: 21; }
.kt-popup-shell--window .kt-popup-text-panel--minimal .kt-tranbox-header--compact { border-radius: 50%; box-shadow: var(--kt-shadow-2); }
.kt-popup-shell--window .kt-popup-text-panel--minimal .kt-tranbox-header--compact .MuiIconButton-root { border-radius: 50%; }
.kt-popup-shell--window .kt-translation-source textarea:not([aria-hidden="true"]) { min-height: 28px; }
.kt-popup-shell--window .kt-translation-result { flex: 0 0 auto; min-height: 0; }
.kt-popup-shell--window .kt-translation-result textarea:not([aria-hidden="true"]) { min-height: 28px; }
/* Override unlocked inline height for explicitly locked results so the field
   fills its manual drag target, preserving scrolling regardless of global stylesheet order. */
.kt-popup-shell--window .kt-translation-result .kt-height-locked textarea:not([aria-hidden="true"]) { height: 100% !important; }

.kt-popup-shell.kt-popup-shell--content { width: 100%; min-width: 0; max-height: none; overflow: visible; }
.kt-popup-chrome { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--kt-popup-shell-bg) 72%, transparent); backdrop-filter: blur(24px) saturate(190%); -webkit-backdrop-filter: blur(24px) saturate(190%); }
.kt-popup-header { height: 48px; min-height: 48px; display: flex; align-items: center; gap: 10px; padding: 0 12px; background: transparent; }
.kt-popup-header__logo { width: 36px; height: 36px; border-radius: 12px; }
.kt-popup-brand-button { display: block; flex: none; padding: 0; border: 0; border-radius: 12px; background: transparent; cursor: pointer; }
.kt-popup-header__identity { flex: 0 1 auto; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
.kt-popup-header__title { min-width: 0; max-width: 100%; overflow: hidden; font-size: 14px; font-weight: 700; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-header__spacer { flex: 1; }
.kt-popup-header__drag { display: flex; flex: none; color: var(--kt-onv); cursor: move; }
.kt-popup-header__actions { display: flex; flex: none; align-items: center; gap: 6px; margin-left: auto; }
.kt-popup-header .MuiIconButton-root { display: inline-flex; align-items: center; justify-content: center; cursor: pointer; width: 36px; height: 36px; flex: none; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--kt-popup-secondary); }
.kt-popup-header .MuiIconButton-root svg { display: inline-block; flex: none; fill: currentColor; width: 20px; height: 20px; }
.kt-popup-header--content { box-sizing: border-box; height: 42px; min-height: 42px; gap: 4px; padding-inline: 8px; }
.kt-popup-header--content .kt-popup-header__actions { gap: 0; }
.kt-popup-header .MuiIconButton-root:hover { background: color-mix(in srgb, var(--kt-on) 6%, transparent); color: var(--kt-on); }
/* Page/Text 分段：玻璃轨道 + 滑动浅色拇指，拇指由 activeTab 以 translateX 驱动。 */
.kt-popup-tabs { position: relative; flex: 1; min-width: 0; min-height: 36px; display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 99px; background: var(--kt-popup-glass); backdrop-filter: blur(24px) saturate(190%); -webkit-backdrop-filter: blur(24px) saturate(190%); box-shadow: var(--kt-popup-glass-hi); }
.kt-popup-tab-thumb { position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 2); border-radius: 99px; background: linear-gradient(180deg, #ffffff, #d9d9dd); box-shadow: inset 0 1px 1px #ffffff; transition: transform .7s var(--kt-popup-ease); }
.kt-popup-tab { position: relative; min-width: 0; min-height: 28px; height: 28px; padding: 0 12px; border: 0; border-radius: 99px; background: transparent; color: var(--kt-popup-secondary); font-size: 12.5px; font-weight: 600; line-height: 1; white-space: nowrap; cursor: pointer; transition: color .6s var(--kt-popup-ease); }
.kt-popup-tab[aria-selected="true"] { color: #09090b; font-weight: 700; }
.kt-popup-tab-label { display: block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-scroll { height: auto; overflow: visible; }
.kt-popup-content { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 12px; padding: 12px; }
.kt-popup-shell:not(.kt-popup-shell--content):not(.kt-popup-shell--window) .kt-popup-content { padding-top: 4px; }
.kt-popup-loading { min-height: 260px; display: grid; place-items: center; color: var(--kt-onv); }
.kt-popup-loading svg { animation: kt-m3-spin .8s linear infinite; }

/* 打开时各块依次上浮淡入（70ms 间隔）；动效只做 transform/opacity/filter。 */
.kt-popup-content > * { animation: kt-popup-rise .7s var(--kt-popup-ease) both; }
.kt-popup-content > *:nth-child(2) { animation-delay: 70ms; }
.kt-popup-content > *:nth-child(3) { animation-delay: 140ms; }
.kt-popup-content > *:nth-child(4) { animation-delay: 210ms; }
.kt-popup-content > *:nth-child(5) { animation-delay: 280ms; }
.kt-popup-content > *:nth-child(6) { animation-delay: 350ms; }
.kt-popup-content > *:nth-child(7) { animation-delay: 420ms; }
@keyframes kt-popup-rise { from { opacity: 0; transform: translateY(18px); filter: blur(5px); } to { opacity: 1; transform: none; filter: none; } }

/* 弹窗内统一的键盘焦点环（水色内嵌环）；指针静默聚焦不画环。 */
.kt-popup-content button:focus-visible:not([data-kt-focus-silent="true"]),
.kt-popup-content .MuiIconButton-root:focus-visible:not([data-kt-focus-silent="true"]),
.kt-popup-header button:focus-visible:not([data-kt-focus-silent="true"]),
.kt-popup-header .MuiIconButton-root:focus-visible:not([data-kt-focus-silent="true"]) { outline: none; box-shadow: inset 0 0 0 2px var(--kt-popup-focus, var(--kt-pri)); }
.kt-popup-content button:active,
.kt-popup-header button:active { transform: scale(.97); }

.kt-popup-hero { position: relative; display: flex; flex-direction: column; gap: 14px; padding: 16px; border-radius: 28px; background: var(--kt-popup-glass); backdrop-filter: blur(24px) saturate(190%); -webkit-backdrop-filter: blur(24px) saturate(190%); box-shadow: var(--kt-popup-glass-hi), var(--kt-popup-shadow); }
.kt-popup-site-row { min-width: 0; min-height: 28px; display: flex; align-items: center; gap: 6px; }
.kt-popup-favicon { width: 26px; height: 26px; display: grid; flex: none; place-items: center; border-radius: 9px; background: color-mix(in srgb, var(--kt-on) 10%, transparent); color: var(--kt-popup-secondary); }
.kt-popup-favicon img { width: 14px; height: 14px; display: block; object-fit: contain; }
.kt-popup-favicon svg { width: 14px; height: 14px; color: var(--kt-onv); }
.kt-popup-pattern-button { min-width: 0; flex: 1; height: 28px; display: flex; align-items: center; padding: 0 0 0 4px; border: 0; border-radius: 12px; background: transparent; color: var(--kt-on); font-size: 14px; font-weight: 600; cursor: pointer; transition: background .6s var(--kt-popup-ease); }
.kt-popup-pattern-button > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-pattern-button svg { width: 14px; height: 14px; flex: none; color: var(--kt-popup-dim); }
.kt-popup-pattern-button:hover { background: color-mix(in srgb, var(--kt-on) 5%, transparent); }
.kt-popup-pattern-button[aria-expanded="true"] { background: color-mix(in srgb, var(--kt-on) 6%, transparent); }
.kt-popup-blocked-badge { min-width: 0; height: 22px; display: flex; align-items: center; gap: 4px; padding: 0 8px 0 6px; overflow: hidden; border-radius: 12px; background: var(--kt-sf0); color: var(--kt-onerrc); font-size: 11px; font-weight: 600; white-space: nowrap; }
.kt-popup-blocked-badge svg { width: 14px; height: 14px; flex: none; }
/* 保存 chip 即旧保存按钮：同一 disabled 条件与 saveLabel，状态由修饰类承载。 */
.kt-popup-save-chip { display: flex; flex: none; align-items: center; gap: 6px; padding: 5px 10px; border: 0; border-radius: 99px; background: color-mix(in srgb, var(--kt-on) 6%, transparent); color: var(--kt-popup-secondary); font-size: 11px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: background .6s var(--kt-popup-ease), color .6s var(--kt-popup-ease), opacity .6s var(--kt-popup-ease); }
.kt-popup-save-chip svg { width: 12px; height: 12px; flex: none; }
.kt-popup-save-chip--dirty { background: color-mix(in srgb, var(--kt-pri) 16%, transparent); color: var(--kt-pri); }
.kt-popup-save-chip--saved { background: color-mix(in srgb, var(--kt-grn) 14%, transparent); color: var(--kt-grn); }
.kt-popup-save-chip--error { background: var(--kt-errc); color: var(--kt-onerrc); }
.kt-popup-save-chip:disabled { cursor: default; }
.kt-popup-save-chip:disabled:not(.kt-popup-save-chip--saved) { opacity: .5; }
.kt-popup-save-chip[aria-busy="true"] { cursor: progress; }
.kt-popup-language-row { display: grid; grid-template-columns: minmax(0,1fr) 38px minmax(0,1fr); align-items: center; gap: 6px; transition: opacity .6s var(--kt-popup-ease); }
.kt-popup-language { position: relative; min-width: 0; }
.kt-popup-language-select { position: relative; width: 100%; min-width: 0; height: 44px; display: flex; align-items: center; padding: 0 4px 0 14px; border: 0; border-radius: 16px; background: color-mix(in srgb, var(--kt-on) 6%, transparent); box-shadow: inset 0 0 0 1px var(--kt-popup-hair); color: var(--kt-on); text-align: left; font-size: 13.5px; font-weight: 600; cursor: pointer; transition: background .6s var(--kt-popup-ease); }
/* 展开态用底色加深表意，不画主色环：环属焦点语义，指针打开也亮会被读成"主动带焦点框"。 */
.kt-popup-language-select[aria-expanded="true"] { background: var(--kt-sf3); }
.kt-popup-language-select > svg { width: 20px; height: 20px; flex: none; color: var(--kt-popup-dim); }
.kt-popup-language-value { min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-language-value__primary { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-swap.MuiIconButton-root,
.kt-popup-swap26 { width: 38px; height: 38px; display: grid; place-items: center; padding: 0; border: 0; border-radius: 50%; background: color-mix(in srgb, var(--kt-on) 6%, transparent); color: var(--kt-popup-secondary); transition: background .6s var(--kt-popup-ease), color .6s var(--kt-popup-ease); }
.kt-popup-swap.MuiIconButton-root svg,
.kt-popup-swap26 svg { width: 18px; height: 18px; transition: transform .7s var(--kt-popup-ease); }
.kt-popup-swap--rotated svg { transform: rotate(180deg); }
.kt-popup-swap.MuiIconButton-root:hover { color: var(--kt-on); }
.kt-popup-swap.MuiIconButton-root.Mui-disabled,
.kt-popup-swap26:disabled { color: var(--kt-onv); opacity: .35; }
.kt-popup-hero--blocked .kt-popup-language-row { opacity: .38; pointer-events: none; }

/* 全宽主按钮：浅色大药丸 + 右侧圆形箭头；已译态为水色底 + 勾。 */
.kt-popup-translate-button { width: 100%; height: 52px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 5px 5px 5px 22px; border: 0; border-radius: 99px; background: linear-gradient(180deg, var(--kt-popup-pill-bg), color-mix(in srgb, var(--kt-popup-pill-bg) 84%, #000000)); color: var(--kt-popup-pill-ink); font-size: 14.5px; font-weight: 700; cursor: pointer; box-shadow: inset 0 1px 1px rgba(255,255,255,.9), 0 14px 34px -12px color-mix(in srgb, var(--kt-popup-accent) 50%, transparent); transition: transform .6s var(--kt-popup-ease), background .6s var(--kt-popup-ease), color .6s var(--kt-popup-ease), box-shadow .6s var(--kt-popup-ease), opacity .6s var(--kt-popup-ease); }
.kt-popup-translate-button__label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-translate-button__circle { width: 42px; height: 42px; display: grid; flex: none; place-items: center; border-radius: 50%; background: color-mix(in srgb, currentColor 10%, transparent); }
.kt-popup-translate-button__circle svg { width: 20px; height: 20px; }
.kt-popup-translate-button__arrow { transform: rotate(-45deg); transition: transform .5s var(--kt-popup-ease); }
.kt-popup-translate-button:hover .kt-popup-translate-button__arrow { transform: rotate(-45deg) translateX(2px); }
.kt-popup-translate-button__spin { animation: kt-m3-spin 1s linear infinite; }
.kt-popup-translate-button[aria-pressed="true"] { background: linear-gradient(180deg, var(--kt-popup-accent), #6fcfc0); color: #09090b; box-shadow: inset 0 1px 1px rgba(255,255,255,.6), 0 14px 34px -12px color-mix(in srgb, var(--kt-popup-accent) 50%, transparent); }
.kt-popup-translate-button:active { transform: scale(.97); }
.kt-popup-hero--busy .kt-popup-translate-button { cursor: progress; }
.kt-popup-hero--busy .kt-popup-translate-button:active { transform: none; }
.kt-popup-hero--blocked .kt-popup-translate-button { background: var(--kt-err); color: var(--kt-onpri); box-shadow: 0 2px 6px color-mix(in srgb, var(--kt-err) 25%, transparent); }
.kt-popup-translate-button.kt-popup-translate-label--error { background: var(--kt-errc); color: var(--kt-onerrc); box-shadow: none; }
.kt-popup-translate-button:disabled { cursor: not-allowed; }
.kt-popup-hero--no-service .kt-popup-translate-button,
.kt-popup-hero--no-service .kt-popup-translate-button:hover,
.kt-popup-hero--no-service .kt-popup-translate-button:active { background: var(--kt-sf3); color: var(--kt-onv); box-shadow: none; cursor: not-allowed; transform: none; }

/* 页内分区：DISPLAY / ENGINE / AUTOMATION；站内停用时整组变淡禁用。 */
.kt-popup-page-sections { display: flex; flex-direction: column; gap: 12px; transition: opacity .6s var(--kt-popup-ease); }
.kt-popup-page-sections[aria-disabled="true"] { opacity: .38; pointer-events: none; }
.kt-popup-section { display: flex; flex-direction: column; gap: 8px; }
.kt-popup-section-label { display: flex; justify-content: space-between; align-items: center; margin: 4px 6px 0; font-size: 10px; letter-spacing: .2em; text-transform: uppercase; color: var(--kt-popup-secondary); font-weight: 500; }
.kt-popup-display-mode { position: relative; min-width: 0; height: 44px; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); padding: 4px; border-radius: 99px; background: var(--kt-popup-glass); backdrop-filter: blur(24px) saturate(190%); -webkit-backdrop-filter: blur(24px) saturate(190%); box-shadow: var(--kt-popup-glass-hi); }
.kt-popup-display-mode .kt-popup-segment-indicator { top: 4px; bottom: 4px; left: 4px; width: calc(50% - 4px); background: color-mix(in srgb, var(--kt-on) 14%, transparent); box-shadow: inset 1px 1px 0 rgba(255,255,255,.28); }
.kt-popup-display-mode button { position: relative; min-width: 0; overflow: hidden; text-overflow: ellipsis; padding: 0 4px; border: 0; border-radius: 99px; background: transparent; color: var(--kt-popup-secondary); font-size: 12.5px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: color .6s var(--kt-popup-ease); }
.kt-popup-display-mode button[aria-checked="true"] { color: var(--kt-on); }

/* ENGINE：横向滚动的服务 chip 行（无可见滚动条），选中为浅色药丸。 */
.kt-popup-engine-row { position: relative; display: flex; align-items: center; gap: 8px; }
.kt-popup-services { position: relative; min-width: 0; flex: 1; display: flex; gap: 8px; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; padding: 3px 2px; }
.kt-popup-services::-webkit-scrollbar { display: none; }
.kt-popup-services-empty { min-width: 0; min-height: 44px; display: flex; flex: 1; align-items: center; justify-content: center; gap: 8px; padding: 0 16px; border-radius: 99px; background: var(--kt-popup-glass); box-shadow: var(--kt-popup-glass-hi); color: var(--kt-popup-secondary); font-size: 12.5px; font-weight: 500; text-align: center; }
.kt-popup-services-empty > svg { width: 18px; height: 18px; flex: none; }
.kt-popup-services-empty > span { min-width: 0; overflow-wrap: anywhere; }
.kt-popup-segment-indicator { position: absolute; top: 0; bottom: 0; left: 0; width: 33.3333%; border-radius: 99px; pointer-events: none; transition: transform .7s var(--kt-popup-ease); }
.kt-popup-service { position: relative; min-width: 0; height: 36px; display: flex; flex: none; align-items: center; gap: 8px; padding: 0 14px; border: 0; border-radius: 99px; background: color-mix(in srgb, var(--kt-on) 4%, transparent); box-shadow: inset 0 0 0 1px var(--kt-popup-hair); color: var(--kt-popup-secondary); font-size: 12.5px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: background .6s var(--kt-popup-ease), color .6s var(--kt-popup-ease), box-shadow .6s var(--kt-popup-ease); }
.kt-popup-service__dot { width: 7px; height: 7px; border-radius: 50%; background: var(--kt-service-dot, var(--kt-onv)); flex: none; }
.kt-popup-service__name { white-space: nowrap; }
.kt-popup-service[aria-pressed="true"],
.kt-popup-service[aria-checked="true"] { background: var(--kt-popup-pill-bg); color: var(--kt-popup-pill-ink); box-shadow: none; }
.kt-popup-more-service { height: 36px; display: flex; flex: none; align-items: center; gap: 2px; padding: 0 12px; border: 0; border-radius: 99px; background: color-mix(in srgb, var(--kt-on) 4%, transparent); box-shadow: inset 0 0 0 1px var(--kt-popup-hair); color: var(--kt-popup-secondary); font-size: 12px; font-weight: 700; white-space: nowrap; cursor: pointer; transition: background .6s var(--kt-popup-ease), color .6s var(--kt-popup-ease); }
.kt-popup-more-service svg { width: 18px; height: 18px; flex: none; }
.kt-popup-more-service:hover,
.kt-popup-more-service[aria-expanded="true"] { background: color-mix(in srgb, var(--kt-on) 8%, transparent); color: var(--kt-on); }

/* AUTOMATION：一张玻璃列表；行间以发丝线分隔，不画实线边框。 */
.kt-popup-automation-list { border-radius: 24px; background: var(--kt-popup-glass); backdrop-filter: blur(24px) saturate(190%); -webkit-backdrop-filter: blur(24px) saturate(190%); box-shadow: var(--kt-popup-glass-hi), var(--kt-popup-shadow); overflow: hidden; }
.kt-popup-automation-list > * + * { box-shadow: inset 0 1px 0 var(--kt-popup-hair); }
.kt-popup-option-row { min-width: 0; width: 100%; min-height: 52px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 16px; border: 0; border-radius: 0; background: transparent; color: var(--kt-on); font-size: 13.5px; font-weight: 600; text-align: left; cursor: pointer; transition: background .6s var(--kt-popup-ease); }
.kt-popup-option-row:hover { background: color-mix(in srgb, var(--kt-on) 5%, transparent); }
.kt-popup-option-row__text { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 2px; }
.kt-popup-option-row__name { display: flex; align-items: center; gap: 5px; }
.kt-popup-option-row__name > span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-option-row__desc { color: var(--kt-popup-secondary); font-size: 11.5px; font-weight: 400; line-height: 1.35; }
.kt-popup-switch { position: relative; width: 44px; height: 26px; display: inline-block; flex: none; border: 0; border-radius: 999px; background: color-mix(in srgb, var(--kt-on) 14%, transparent); box-shadow: inset 0 0 0 1px var(--kt-popup-hair); transition: background .6s var(--kt-popup-ease); }
.kt-popup-switch > span,
.kt-popup-switch::after { position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; transform: none; border-radius: 999px; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.4); transition: transform .6s var(--kt-popup-ease); }
.kt-popup-switch:not(:has(> span))::after { content: ""; }
.kt-popup-switch[data-checked="true"] { background: linear-gradient(135deg, var(--kt-popup-accent), #6fcfc0); box-shadow: none; }
.kt-popup-switch[data-checked="true"] > span,
.kt-popup-switch[data-checked="true"]::after { transform: translateX(18px); }
.kt-popup-advanced-toggle { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border: 0; background: transparent; color: var(--kt-popup-secondary); font-size: 13px; font-weight: 600; cursor: pointer; transition: color .6s var(--kt-popup-ease), background .6s var(--kt-popup-ease); }
.kt-popup-advanced-toggle:hover { color: var(--kt-on); }
.kt-popup-advanced-toggle svg { width: 14px; height: 14px; transition: transform .6s var(--kt-popup-ease); }
.kt-popup-advanced-toggle[aria-expanded="true"] svg { transform: rotate(180deg); }
.kt-popup-advanced-fold { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .7s var(--kt-popup-ease); }
.kt-popup-advanced-fold--open { grid-template-rows: 1fr; }
.kt-popup-advanced-fold > div { overflow: hidden; min-height: 0; }
.kt-popup-advanced-fold > div > * + * { box-shadow: inset 0 1px 0 var(--kt-popup-hair); }
.kt-popup-style-select { position: relative; min-width: 0; width: 100%; height: 48px; display: flex; align-items: center; gap: 6px; padding: 0 16px; border: 0; border-radius: 0; background: transparent; color: var(--kt-on); cursor: pointer; transition: background .6s var(--kt-popup-ease); }
.kt-popup-style-select:hover { background: color-mix(in srgb, var(--kt-on) 5%, transparent); }
/* 同 .kt-popup-language-select：展开态降为底色表意，主色环只留给键盘焦点。 */
.kt-popup-style-select[aria-expanded="true"] { background: var(--kt-sf4); }
.kt-popup-style-label { flex: none; color: var(--kt-popup-muted); font-size: 11px; font-weight: 600; }
.kt-popup-style-value { height: 100%; min-width: 0; flex: 1; overflow: hidden; font-size: 13px; font-weight: 600; text-align: center; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-style-value::after { content: ""; display: inline-block; height: 100%; vertical-align: middle; }
.kt-popup-style-value > span { display: inline; vertical-align: middle; }
.kt-popup-style-select > svg { width: 18px; height: 18px; flex: none; color: var(--kt-onv); }
.kt-popup-editor-button { min-width: 0; width: 100%; height: 48px; display: flex; align-items: center; justify-content: flex-start; gap: 10px; padding: 0 16px; border: 0; border-radius: 0; background: transparent; color: var(--kt-popup-accent-ink); font-size: 13px; font-weight: 600; text-align: left; white-space: nowrap; cursor: pointer; transition: background .6s var(--kt-popup-ease); }
.kt-popup-editor-button:hover { background: color-mix(in srgb, var(--kt-on) 5%, transparent); }
.kt-popup-editor-button svg { width: 18px; height: 18px; flex: none; margin-inline: 0; }
.kt-popup-editor-button[aria-busy="true"] { cursor: progress; }
.kt-popup-editor-button[data-error="true"] { color: var(--kt-err); }
.kt-popup-touch-row { padding: 8px 12px 12px; }
.kt-popup-touch-row .MuiTextField-root { width: 100%; }
.kt-popup-dirty-dot { position: absolute; top: -2px; right: -2px; width: 8px; height: 8px; border-radius: 50%; background: var(--kt-pri); box-shadow: 0 0 0 2px var(--kt-sf0); pointer-events: none; }
.kt-popup-dirty-dot--inline { position: static; width: 6px; height: 6px; flex: none; box-shadow: none; }

/* ON-PAGE TOOLS：三块玻璃瓷砖；开启态为水色渐变 + 右上辉光点。 */
.kt-popup-global-features { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 8px; }
.kt-popup-global-feature { position: relative; min-width: 0; min-height: 76px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 14px 10px 12px; border: 0; border-radius: 22px; background: var(--kt-popup-glass); backdrop-filter: blur(24px) saturate(190%); -webkit-backdrop-filter: blur(24px) saturate(190%); box-shadow: var(--kt-popup-glass-hi); color: var(--kt-popup-secondary); font-size: 12px; font-weight: 600; text-align: center; cursor: pointer; transition: background .6s var(--kt-popup-ease), color .6s var(--kt-popup-ease), box-shadow .6s var(--kt-popup-ease); }
.kt-popup-global-feature > svg { width: 22px; height: 22px; flex: none; }
.kt-popup-global-feature > span { min-width: 0; line-height: 1.3; }
.kt-popup-global-feature::after { content: ""; position: absolute; top: 10px; right: 10px; width: 6px; height: 6px; border-radius: 50%; background: color-mix(in srgb, var(--kt-on) 20%, transparent); transition: background .6s var(--kt-popup-ease), box-shadow .6s var(--kt-popup-ease); }
.kt-popup-global-feature[aria-pressed="true"] { background: linear-gradient(135deg, color-mix(in srgb, var(--kt-popup-accent) 26%, transparent), color-mix(in srgb, var(--kt-popup-accent) 7%, transparent)); color: var(--kt-on); }
.kt-popup-global-feature[aria-pressed="true"]::after { background: var(--kt-popup-accent); box-shadow: 0 0 10px var(--kt-popup-accent); }
.kt-popup-global-feature[data-error="true"] { color: var(--kt-err); }
.kt-popup-global-feature[aria-busy="true"] { opacity: 1; cursor: progress; }
/* An inset keyboard ring stays visible inside the clipped segmented frame. */
.kt-popup-global-feature:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--kt-popup-focus, var(--kt-pri)); }
.kt-popup-global-feature[aria-pressed="true"]:focus-visible { box-shadow: inset 0 0 0 2px var(--kt-popup-focus, var(--kt-pri)); }
/* forced-colors 域 UA 丢弃上方 box-shadow 内嵌环：键盘环改以系统色 outline
   兜底（不写描边色，交强制引擎）；必须排在默认 :focus-visible 之后，同
   特异度靠源码顺序压过 outline:none。与 settings preset-chip 的
   forced-colors 块同范式。 */
@media (forced-colors: active) {
  .kt-popup-global-feature:focus-visible { outline: 3px solid; outline-offset: -3px; box-shadow: none; }
}

.kt-popup-bottom-actions { display: flex; align-items: center; gap: 8px; margin-top: -2px; padding: 0 2px; }
.kt-popup-disable-button,
.kt-popup-cache-button { height: 36px; display: flex; align-items: center; gap: 7px; padding: 9px 13px; border: 0; border-radius: 99px; background: transparent; box-shadow: inset 0 0 0 1px var(--kt-popup-hair); color: var(--kt-popup-secondary); font-size: 12px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: background .6s var(--kt-popup-ease), color .6s var(--kt-popup-ease); }
.kt-popup-disable-button svg,
.kt-popup-cache-button svg { width: 15px; height: 15px; flex: none; }
.kt-popup-disable-button:hover { background: var(--kt-popup-danger-hover); color: var(--kt-onerrc); }
.kt-popup-cache-button:hover { background: color-mix(in srgb, var(--kt-on) 5%, transparent); color: var(--kt-on); }
.kt-popup-cache-button[data-status="done"] { color: var(--kt-grn); cursor: default; }
.kt-popup-cache-button[data-status="error"] { color: var(--kt-err); }
.kt-popup-cache-button[data-status="clearing"] { cursor: progress; }
.kt-popup-version { margin-left: auto; padding-right: 6px; color: var(--kt-popup-dim); font-size: 11px; white-space: nowrap; }
.kt-popup-action-error { color: var(--kt-err); font-size: 11px; }

/* Menus are portaled to the theme root, outside the scrolling popup shell. */
.kt-popup-menu.MuiPaper-root,
.kt-popup-language-menu.MuiPaper-root { width: max-content; max-width: calc(100% - 16px); overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 8px 0; border: 1px solid var(--kt-linev); border-radius: 4px; background: var(--kt-sf0); color: var(--kt-on); box-shadow: var(--kt-shadow-2); --kt-popup-muted: #5F6368; }
.kt-popup-menu .MuiMenu-list,
.kt-popup-language-menu .MuiMenu-list { padding: 0; }
.kt-popup-menu .MuiMenuItem-root { min-height: 48px; padding: 0 16px; }
.kt-popup-menu-title { padding: 6px 10px 4px; color: var(--kt-onv); font-size: 11px; font-weight: 600; }
/* 选中状态由行首分发器勾选字形呈现（PopupTextPanel 多选行 = CheckBox 字形
   mui/lucide 交换；pattern 菜单行首 radio 图标恒挂载），菜单行不自带勾。
   主题基槽 ::before 勾形绘制已在 M3Theme 整体退役（勾槽退役），此处不再
   需要任何剥除/封杀规则。 */
.kt-popup-pattern-option.MuiMenuItem-root { min-height: 48px; display: flex; align-items: center; gap: 12px; padding: 0 16px; }
/* 选中实底特异性 (0,4,0)：恒压 MUI 基槽状态规则（hover/selected:hover/focusVisible
   编译形态最高 (0,3,0)），不依赖 emotion 注入顺序。 */
.kt-popup-pattern-menu .kt-popup-pattern-option.MuiMenuItem-root.Mui-selected { background: var(--kt-secc); color: var(--kt-onsecc); }
.kt-popup-pattern-option.MuiMenuItem-root.Mui-selected > svg { color: var(--kt-onsecc); }
/* 选中实底上的副标题：small 有显式 --kt-onv，会压过菜单项继承的 onsecc，
   须单独覆盖，否则 secc 底上呈现 sf0 底的次要文字色。 */
.kt-popup-pattern-menu .kt-popup-pattern-option.MuiMenuItem-root.Mui-selected .kt-popup-pattern-copy small { color: var(--kt-onsecc); }
@media (hover: hover) {
  .kt-popup-menu .MuiMenuItem-root:hover { background: color-mix(in srgb, currentColor 8%, transparent); }
  .kt-popup-pattern-menu .kt-popup-pattern-option.MuiMenuItem-root.Mui-selected:hover { background: color-mix(in srgb, var(--kt-onsecc) 8%, var(--kt-secc)); }
}
.kt-popup-pattern-option > svg { width: 20px; height: 20px; flex: none; color: var(--kt-line); }
.kt-popup-pattern-copy { min-width: 0; display: flex; flex-direction: column; line-height: 1.35; }
.kt-popup-pattern-copy > span { font-size: 13px; font-weight: 600; }
.kt-popup-pattern-copy small { color: var(--kt-onv); font-size: 11px; }
.kt-popup-service-option.MuiMenuItem-root { min-height: 48px; display: flex; align-items: center; gap: 12px; padding: 0 16px; font-size: 13px; font-weight: 600; }
.kt-service-logo { width: 20px; height: 20px; display: grid; flex: none; place-items: center; border: 1px solid var(--kt-sf4); border-radius: 50%; background: #FFFFFF; }
.kt-service-logo img { width: 12px; height: 12px; display: block; object-fit: contain; }
.kt-popup-service-option .kt-service-logo { width: 22px; height: 22px; }
.kt-popup-service-option .kt-service-logo img { width: 14px; height: 14px; }
.kt-popup-service-option > span:not(.kt-service-logo) { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-service-option > svg { width: 20px; height: 20px; flex: none; color: var(--kt-line); }
.kt-popup-service-option.MuiMenuItem-root.Mui-selected > svg { color: var(--kt-onsecc); }
.kt-popup-style-menu.MuiPaper-root { width: 322px; padding: 8px; }
.kt-popup-style-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); grid-auto-rows: 32px; align-content: start; gap: 6px; }
.kt-popup-style-chip { min-width: 0; height: 32px; display: inline-block; padding: 0 4px; overflow: hidden; text-overflow: ellipsis; border: 1px solid var(--kt-linev); border-radius: 8px; background: var(--kt-sf0); color: var(--kt-on); font-size: 11.5px; font-weight: 600; white-space: nowrap; cursor: pointer; }
.kt-popup-style-chip[aria-pressed="true"] { border-color: var(--kt-onsecc); background: var(--kt-secc); color: var(--kt-onsecc); }
.kt-popup-style-chip > span { display: inline; }
.kt-popup-language-menu.MuiPaper-root { max-height: min(320px, calc(100% - 16px)); scrollbar-gutter: stable; }
.kt-popup-language-option.MuiMenuItem-root,
.kt-popup-language-menu .MuiMenuItem-root { min-height: 48px; display: flex; align-items: center; gap: 12px; padding: 0 16px; }
.kt-popup-language-option__copy { min-width: 0; display: flex; flex: 1; align-items: baseline; gap: 6px; }
.kt-popup-language-option__primary,
.kt-popup-language-menu__primary { min-width: 0; overflow: hidden; text-overflow: ellipsis; color: var(--kt-on); font-size: 13px; font-weight: 600; white-space: nowrap; }
.kt-popup-language-option__secondary,
.kt-popup-language-menu__secondary { min-width: 0; overflow: hidden; color: var(--kt-popup-muted); font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }
.kt-popup-language-divider,
.kt-popup-language-menu .MuiDivider-root { height: 1px; margin: 4px 6px; border: 0; background: var(--kt-sf3); }
/* 顶栏 "…" 菜单：玻璃拟态，20px 圆角；其它弹窗菜单仍守 M3 的 4px 几何。 */
.kt-popup-menu.kt-popup-header-menu.MuiPaper-root { width: 190px; min-width: 190px; padding: 6px; border: 0; border-radius: 20px; background: linear-gradient(135deg, rgba(255,255,255,.17), rgba(255,255,255,.04) 50%, rgba(255,255,255,.07)); backdrop-filter: blur(24px) saturate(190%); -webkit-backdrop-filter: blur(24px) saturate(190%); box-shadow: inset 1px 1px 0 rgba(255,255,255,.36), inset -1px -1px 0 rgba(255,255,255,.08), 0 12px 28px -16px rgba(0,0,0,.55); }
.kt-m3-root[data-theme="light"] .kt-popup-menu.kt-popup-header-menu.MuiPaper-root { background: linear-gradient(135deg, rgba(0,0,0,.05), rgba(0,0,0,.015) 50%, rgba(0,0,0,.035)); box-shadow: inset 1px 1px 0 rgba(255,255,255,.85), inset -1px -1px 0 rgba(0,0,0,.04), 0 12px 28px -16px rgba(0,0,0,.18); }
.kt-popup-header-menu .MuiMenuItem-root { min-height: 44px; padding: 0 12px; border-radius: 14px; }

.kt-popup-text-panel { padding: 0; animation: kt-m3-rise .35s var(--kt-spring); }
.kt-popup-shell--text { min-height: var(--kt-popup-page-height); overflow: visible; --kt-popup-text-base-height: max(0px, calc(var(--kt-popup-page-height) - var(--kt-popup-header-height) - 16px)); }
.kt-popup-shell--text > .kt-popup-scroll--text { height: auto; overflow: visible; padding: 4px 12px 12px; }
.kt-popup-shell--text .kt-popup-text-panel { min-width: 0; animation: none; }
.kt-popup-shell--window .kt-popup-text-panel { padding: 0; animation: none; }
.kt-popup-empty { min-height: 180px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 24px; color: var(--kt-onv); text-align: center; }
.kt-popup-empty__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }

/* Results extend the document instead of sharing a nested scrolling pane. */
html.kt-toolbar-popup--text { overflow-y: auto; }

@media (max-width: 359px) {
  .kt-popup-header { gap: 4px; padding-inline: 8px; }
  .kt-popup-header__actions { gap: 2px; }
  .kt-popup-tab { padding-inline: 8px; }
  .kt-popup-blocked-badge { padding-inline: 4px; font-size: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .kt-popup-content > * { animation: none; }
  .kt-popup-shell *,
  .kt-popup-shell *::before,
  .kt-popup-shell *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
`;
