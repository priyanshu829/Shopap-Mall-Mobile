import { MD3DarkTheme, MD3LightTheme, MD3Theme } from 'react-native-paper';

// Extend the theme type to include custom properties
export interface AppTheme extends MD3Theme {
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  borderRadius: {
    small: number;
    medium: number;
    large: number;
  };
  semanticColors: {
    success: string;
    successContainer: string;
    info: string;
    infoContainer: string;
    warning: string;
    warningContainer: string;
    error: string;
    errorContainer: string;
  };
  utilityColors: {
    verified: string;
    notVerified: string;
    online: string;
    offline: string;
    inStorePickup: string;
    homeDelivery: string;
    expressDelivery: string;
    ratings: string;
    floating_cart_items: string;
    checkoutPrimary: string;
  };
  categoryPalette: string[];
}

export const lightTheme: AppTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    // Primary red color scheme
    primary: '#B8131B',
    onPrimary: '#FFFFFF',
    primaryContainer: '#FFDAD6',
    onPrimaryContainer: '#410002',

    // Secondary - minimal neutral gray
    secondary: '#775652',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#FFDAD6',
    onSecondaryContainer: '#2C1512',

    // Tertiary - keeping minimal, using a muted accent
    tertiary: '#6B5B2F',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#F4DFA8',
    onTertiaryContainer: '#231B00',

    // Error - keeping default red tones but adjusted
    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#410002',

    // Surfaces - clean whites and light grays
    surface: '#FFFFFF',
    onSurface: '#201A19',
    surfaceVariant: '#F5DDDA',
    onSurfaceVariant: '#534341',

    // Outline and backgrounds
    outline: '#857371',
    outlineVariant: '#D8C2BF',
    background: '#FFFBFF',
    onBackground: '#201A19',

    // Inverse colors for components
    inverseSurface: '#362F2E',
    inverseOnSurface: '#FBEEEC',
    inversePrimary: '#FFB4AB',
  },
  roundness: 12,
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    small: 4,
    medium: 8,
    large: 12,
  },
  semanticColors: {
    success: '#52c41a',          // ✅ primary green
    successContainer: '#E6F7E6', // very light green background

    warning: '#FFC107',          // ✅ amber
    warningContainer: '#FFF8E1', // very light amber background

    error: '#F44336',            // ✅ red
    errorContainer: '#FFEBEE',   // very light red background

    info: '#2196F3',             // ✅ blue
    infoContainer: '#E3F2FD',    // very light blue background
  },

  utilityColors: {
    verified: '#4CAF50',
    notVerified: '#FF9800',
    inStorePickup: '#81C784',
    homeDelivery: '#64B5F6',
    expressDelivery: '#FFB74D',
    ratings: "#4CAF50",
    floating_cart_items: "#4CAF50",
    online: '#2E7D32',   // green
    offline: '#D32F2F',  // red
    checkoutPrimary: '#667eea',
  },
  categoryPalette: [
    '#4CAF50', // green
    '#2196F3', // blue
    '#FF9800', // orange
    '#9C27B0', // purple
    '#E91E63', // pink
    '#009688', // teal
  ]
};

export const darkTheme: AppTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    // Primary red color scheme for dark mode
    primary: '#FFB4AB',
    onPrimary: '#690005',
    primaryContainer: '#93000A',
    onPrimaryContainer: '#FFDAD6',

    // Secondary - muted grays for dark mode
    secondary: '#E7BDB7',
    onSecondary: '#442926',
    secondaryContainer: '#5D3F3B',
    onSecondaryContainer: '#FFDAD6',

    // Tertiary - muted accent for dark mode
    tertiary: '#D7C38C',
    onTertiary: '#3A2F05',
    tertiaryContainer: '#524619',
    onTertiaryContainer: '#F4DFA8',

    // Error colors for dark mode
    error: '#FFB4AB',
    onError: '#690005',
    errorContainer: '#93000A',
    onErrorContainer: '#FFDAD6',

    // Dark surfaces
    surface: '#1A1110',
    onSurface: '#F0DEDC',
    surfaceVariant: '#534341',
    onSurfaceVariant: '#D8C2BF',

    // Dark outline and backgrounds
    outline: '#A08C89',
    outlineVariant: '#534341',
    background: '#1A1110',
    onBackground: '#F0DEDC',

    // Inverse colors for dark mode
    inverseSurface: '#F0DEDC',
    inverseOnSurface: '#362F2E',
    inversePrimary: '#B8131B',
  },
  roundness: 12,
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    small: 4,
    medium: 8,
    large: 12,
  },
  semanticColors: {
    success: '#52c41a',          // ✅ primary green
    successContainer: '#E6F7E6', // very light green background

    warning: '#FFC107',          // ✅ amber
    warningContainer: '#FFF8E1', // very light amber background

    error: '#F44336',            // ✅ red
    errorContainer: '#FFEBEE',   // very light red background

    info: '#2196F3',             // ✅ blue
    infoContainer: '#E3F2FD',    // very light blue background
  },
  utilityColors: {
    verified: '#4CAF50',
    notVerified: '#FF9800',
    online: '#2E7D32',   // green
    offline: '#D32F2F',  // red
    inStorePickup: '#81C784',
    homeDelivery: '#64B5F6',
    expressDelivery: '#FFB74D',
    ratings: "#4CAF50",
    floating_cart_items: "#4CAF50",
    checkoutPrimary: '#667eea',
  },

  categoryPalette: [
    '#4CAF50', // green
    '#2196F3', // blue
    '#FF9800', // orange
    '#9C27B0', // purple
    '#E91E63', // pink
    '#009688', // teal
  ]
};