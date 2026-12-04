import { useId, useState } from "react";
import {
  CloseRoundedIcon,
  CropRoundedIcon,
  DragIndicatorRoundedIcon,
  InsertDriveFileRoundedIcon,
  MoreVertIcon,
  OpenInNewRoundedIcon,
  RateReviewRoundedIcon,
  SettingsRoundedIcon,
  VolunteerActivismRoundedIcon,
} from "../../components/icons";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Logo from "../../components/Logo";
import PopupMenu from "./PopupMenu";
import { REVIEW_URL, SUPPORT_URL } from "./supportLinks";
import { useI18n } from "../../hooks/I18n";
import { sendTabMsg } from "../../libs/msg";
import { MSG_IMAGE_SCREENSHOT } from "../../config/msg";
import { checkScreenshotSupport } from "../../libs/imageTranslate/screenshotSupport";
import { isExt } from "../../libs/client";
import { openFileTranslatePage } from "../../libs/navigation";
import { scriptFocus } from "../../hooks/focusModality";

export default function Header({
  onClose,
  openSeparateWindow,
  openSettings,
  processActions,
  children,
}) {
  const i18n = useI18n();
  const appName = process.env.REACT_APP_NAME || "KISS Translator";
  const moreMenuId = useId();
  const [moreAnchor, setMoreAnchor] = useState(null);

  const handleHomepage = () => {
    window.open(process.env.REACT_APP_SITEURL, "_blank", "noopener,noreferrer");
  };

  // 关闭更多菜单时把焦点还给触发按钮（与旧 SupportButton 的关菜单行为一致）。
  const closeMoreMenu = () => {
    scriptFocus(moreAnchor);
    setMoreAnchor(null);
  };

  const openMoreLink = (url) => {
    closeMoreMenu();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleScreenshot = async () => {
    if (!(await checkScreenshotSupport(i18n))) return;
    if (onClose) {
      onClose();
      await processActions({ action: MSG_IMAGE_SCREENSHOT });
      return;
    }
    try {
      await sendTabMsg(MSG_IMAGE_SCREENSHOT);
    } finally {
      if (isExt) {
        window.close();
      }
    }
  };

  return (
    <header
      className={`kt-popup-header${onClose ? " kt-popup-header--content" : ""}`}
    >
      {onClose && (
        <span className="kt-popup-header__drag" aria-hidden="true">
          <DragIndicatorRoundedIcon fontSize="small" />
        </span>
      )}
      <button
        type="button"
        className="kt-popup-brand-button"
        onClick={handleHomepage}
        aria-label={appName}
        title={`${appName} v${process.env.REACT_APP_VERSION}`}
      >
        <Logo size={36} className="kt-popup-header__logo" />
      </button>
      {onClose && (
        <span className="kt-popup-header__identity">
          <span className="kt-popup-header__title">{appName}</span>
        </span>
      )}
      {children}
      {onClose && <span className="kt-popup-header__spacer" />}
      <span className="kt-popup-header__actions">
        <IconButton
          onClick={openSettings}
          aria-label={i18n("setting")}
          title={i18n("setting")}
        >
          <SettingsRoundedIcon />
        </IconButton>
        <IconButton
          onClick={(event) => setMoreAnchor(event.currentTarget)}
          aria-label={i18n("popup_more_actions")}
          title={i18n("popup_more_actions")}
          aria-controls={moreAnchor ? moreMenuId : undefined}
          aria-expanded={moreAnchor ? "true" : undefined}
          aria-haspopup="menu"
        >
          <MoreVertIcon />
        </IconButton>
        {onClose && (
          <IconButton
            onClick={onClose}
            aria-label={i18n("close")}
            title={i18n("close")}
          >
            <CloseRoundedIcon />
          </IconButton>
        )}
      </span>
      <PopupMenu
        id={moreMenuId}
        anchorEl={moreAnchor}
        open={Boolean(moreAnchor)}
        onClose={closeMoreMenu}
        ariaLabel={i18n("popup_more_actions")}
        align="right"
        estimatedHeight={5 * 48 + 16}
        className="kt-popup-header-menu"
      >
        <MenuItem
          aria-label={i18n("file_translate_title")}
          title={i18n("file_translate_title")}
          onClick={() => {
            closeMoreMenu();
            void openFileTranslatePage();
          }}
        >
          <ListItemIcon>
            <InsertDriveFileRoundedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{i18n("file_translate_title")}</ListItemText>
        </MenuItem>
        <MenuItem
          aria-label={i18n("image_screenshot_translate")}
          title={i18n("image_screenshot_translate")}
          onClick={() => {
            closeMoreMenu();
            void handleScreenshot();
          }}
        >
          <ListItemIcon>
            <CropRoundedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{i18n("image_screenshot_translate")}</ListItemText>
        </MenuItem>
        {!onClose && (
          <MenuItem
            aria-label={i18n("open_separate_window")}
            title={i18n("open_separate_window")}
            onClick={() => {
              closeMoreMenu();
              openSeparateWindow();
            }}
          >
            <ListItemIcon>
              <OpenInNewRoundedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{i18n("open_separate_window")}</ListItemText>
          </MenuItem>
        )}
        <MenuItem
          aria-label={i18n("comment_support")}
          title={i18n("comment_support")}
          onClick={() => openMoreLink(REVIEW_URL)}
        >
          <ListItemIcon>
            <RateReviewRoundedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{i18n("comment_support")}</ListItemText>
        </MenuItem>
        <MenuItem
          aria-label={i18n("appreciate_support")}
          title={i18n("appreciate_support")}
          onClick={() => openMoreLink(SUPPORT_URL)}
        >
          <ListItemIcon>
            <VolunteerActivismRoundedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{i18n("appreciate_support")}</ListItemText>
        </MenuItem>
      </PopupMenu>
    </header>
  );
}
