export const ICONS = {
  // Navigation
  HOME: 'home',
  BACK: 'arrow-left',
  FORWARD: 'arrow-right',
  CLOSE: 'close',
  CLOSE_CIRCLE_OUTLINE: 'close-circle-outline',
  MENU: 'menu',
  UP: 'chevron-up',
  DOWN: 'chevron-down',

  // Actions
  ADD: 'plus',
  SUBTRACT: 'minus',
  DELETE: 'delete',
  EDIT: 'pencil',
  SAVE: 'content-save',
  SEARCH: 'magnify',
  FILTER: 'filter-outline',
  SORT: 'sort',
  REFRESH: 'refresh',
  TOGGLE_THEME: 'theme-light-dark',
  SUN_ICON: 'white-balance-sunny',
  MOON_ICON: 'moon-waning-crescent',
  MORE: 'dots-vertical',

  // User
  PROFILE: 'account-circle-outline',
  SETTINGS: 'cog',
  LOGOUT: 'logout',
  LOGIN: 'login',

  // Content
  FAVORITE: 'heart',
  FAVORITE_OUTLINE: 'heart-outline',
  SHARE: 'share',
  DOWNLOAD: 'download',
  UPLOAD: 'upload',
  IMAGE: 'image',
  CAMERA: 'camera',
  CART: 'cart',              // 🛒 new
  QR_CODE: 'qrcode-scan',    // 🔲 new
  CATEGORIES: 'shape',
  DOCUMENT: 'file-document-outline',
  LOCK: 'shield-lock-outline',
  SHIELD_OUTLINE: "shield-check-outline",
  STAR: 'star',
  TAG_OUTLINE: 'tag-outline',

  // Communication
  MESSAGE: 'message',
  PHONE: 'phone-outline',
  EMAIL: 'email',
  NOTIFICATION: 'bell',
  NOTIFICATION_OFF: 'bell-off',
  WIFI: 'wifi',
  WHATSAPP: 'whatsapp',
  SEARCH_STORE: 'store-search',

  // Status
  CHECK: 'check',
  ERROR: 'alert-circle',
  ERROR_OUTLINE: 'alert-circle-outline',
  WARNING: 'alert',
  INFO: 'information-outline',
  INFO_OUTLINE: 'information-outline',
  CHECK_CIRCLE: 'check-circle',
  CHECK_CIRCLE_OUTLINE: 'check-circle-outline',

  // UI Elements
  EYE: 'eye',
  EYE_OFF: 'eye-off',
  CALENDAR: 'calendar',
  CLOCK: 'clock',
  CLOCK_OUTLINE: 'clock-outline',
  LOCATION: 'map-marker',
  CURRENT_LOCATION: 'crosshairs-gps',
  STORE: 'storefront-outline',
  CAR: 'car-outline',
  DELIVERY_OUTLINE: 'truck-delivery-outline',
  FLASH: 'flash-outline',
  GIFT: 'gift-outline',
  ORDER: 'clipboard-list-outline',
  HISTORY: 'history',
  HELP_CIRCLE_OUTLINE: 'help-circle-outline',
} as const;

export type IconName = keyof typeof ICONS;
export type IconValue = typeof ICONS[IconName];

export const ICON_SIZES = {
  SMALL: 16,
  MEDIUM: 24,
  LARGE: 32,
  EXTRA_LARGE: 48,
} as const;

export type IconSizeKey = keyof typeof ICON_SIZES;
export type IconSizeValue = typeof ICON_SIZES[IconSizeKey];