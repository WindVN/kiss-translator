import { ICON_COLOR_PRESETS } from "../../styles/m3";

export const COLLAPSED_SERVICE_LIMIT = 3;

// 引擎 chip 的彩色圆点：ApiProviderIcon 不提供按服务区分的颜色，
// 故用仓内既有的图标色环（ICON_COLOR_PRESETS 的 darkHex 莫兰迪色）
// 按服务 key 稳定哈希取色，不自造品牌色；同一服务在深浅主题下同色。
const SERVICE_DOT_COLORS = ICON_COLOR_PRESETS.map((preset) => preset.darkHex);

export function getServiceDotColor(key) {
  const text = String(key || "");
  let hash = 0;
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash * 31 + text.charCodeAt(index)) >>> 0;
  }
  return SERVICE_DOT_COLORS[hash % SERVICE_DOT_COLORS.length];
}

export function getVisibleServices(services, activeKey, showAllServices) {
  if (showAllServices || services.length <= COLLAPSED_SERVICE_LIMIT) {
    return services;
  }

  const firstServices = services.slice(0, COLLAPSED_SERVICE_LIMIT);
  if (firstServices.some(({ key }) => key === activeKey)) {
    return firstServices;
  }

  const activeService = services.find(({ key }) => key === activeKey);
  return activeService
    ? [...services.slice(0, COLLAPSED_SERVICE_LIMIT - 1), activeService]
    : firstServices;
}
