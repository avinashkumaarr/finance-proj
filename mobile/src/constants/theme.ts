/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#102A43', // navy-900
    background: '#F0F4F8', // navy-50
    surface: '#FFFFFF',
    surfaceVariant: '#D9E2EC', // navy-100
    primary: '#10B981', // emerald-500
    primaryGlow: 'rgba(16, 185, 129, 0.15)',
    border: '#BCCCDC', // navy-200
    textSecondary: '#627D98', // navy-500
    emerald: '#10B981',
    navy: '#102A43',
    charcoal: '#0F172A',
  },
  dark: {
    text: '#FFFFFF',
    background: '#0F172A', // charcoal
    surface: '#1E293B', // Tailwind slate-800 for card backgrounds in dark mode
    surfaceVariant: '#334155', // Tailwind slate-700
    primary: '#34D399', // emerald-400
    primaryGlow: 'rgba(52, 211, 153, 0.15)',
    border: '#334155', // slate-700
    textSecondary: '#94A3B8', // slate-400
    emerald: '#10B981',
    navy: '#102A43',
    charcoal: '#0F172A',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
