/**
 * Design tokens extracted from Stitch design
 */

export const Colors = {
  light: {
    primary: '#4c3e74',
    background: '#f7f7f7',
    text: '#131217',
    textSecondary: '#6c6581',
    surface: '#faf9fb',
    border: '#e0e0e0',
  },
  dark: {
    primary: '#8a7aa8',
    background: '#242329',
    text: '#ffffff',
    textSecondary: '#a0a0a0',
    surface: '#2a2930',
    border: '#3a3940',
  },
} as const;

export type Theme = 'light' | 'dark';
