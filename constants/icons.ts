export const ICONS = {
  // Navigation
  HOME: 'home',
  BACK: 'arrow-left',
  FORWARD: 'arrow-right',
  CLOSE: 'close',
  MENU: 'menu',
  UP: 'chevron-up',
  DOWN: 'chevron-down',
  
  // Actions
  ADD: 'plus',
  DELETE: 'delete',
  EDIT: 'pencil',
  SAVE: 'content-save',
  SEARCH: 'magnify',
  FILTER: 'filter',
  REFRESH: 'refresh',
  TOGGLE_THEME:'theme-light-dark',
  SUN_ICON: 'white-balance-sunny',
  MOON_ICON:'moon-waning-crescent',
  MORE: 'dots-vertical',
  
  // User
  PROFILE: 'account-circle',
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
  DOCUMENT: 'file-document',
  LOCK:'shield-lock',
  STAR: 'star',
  
  // Communication
  MESSAGE: 'message',
  PHONE: 'phone',
  EMAIL: 'email',
  NOTIFICATION: 'bell',
  NOTIFICATION_OFF: 'bell-off',
  WIFI: 'wifi',
  WHATSAPP: 'whatsapp',
  SEARCH_STORE:'store-search',
  
  // Status
  CHECK: 'check',
  ERROR: 'alert-circle',
  WARNING: 'alert',
  INFO: 'information',
  SUCCESS: 'check-circle',
  
  // UI Elements
  EYE: 'eye',
  EYE_OFF: 'eye-off',
  CALENDAR: 'calendar',
  CLOCK: 'clock',
  LOCATION: 'map-marker',
  CURRENT_LOCATION: 'crosshairs-gps',
  STORE: 'storefront-outline',
  CAR: 'car-outline',
  FLASH: 'flash-outline'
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