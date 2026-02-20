export type ThemeName = 'dark' | 'green' | 'white';

export interface ThemeColors {
  // Backgrounds
  background: string;
  backgroundSecondary: string;
  backgroundTertiary: string;

  // Text
  text: string;
  textSecondary: string;
  textTertiary: string;

  // Primary color
  primary: string;
  primaryLight: string;
  primaryDark: string;

  // Status colors
  success: string;
  error: string;
  warning: string;
  info: string;

  // Chart colors
  chartBiogas: string;
  chartBiomethane: string;
  chartEnergy: string;

  // Borders
  border: string;
  borderLight: string;

  // Refinery status colors
  statusFailure: string;
  statusOff: string;
  statusStandby: string;
  statusAutoCycle: string;
}

export const themes: Record<ThemeName, ThemeColors> = {
  dark: {
    // Backgrounds
    background: '#0A0A0A',
    backgroundSecondary: '#1A1A1A',
    backgroundTertiary: '#262626',

    // Text
    text: '#FFFFFF',
    textSecondary: '#808080',
    textTertiary: '#4A4A4A',

    // Primary
    primary: '#069782',
    primaryLight: '#00FFD0',
    primaryDark: '#045A4E',

    // Status
    success: '#10B981',
    error: '#EF4444',
    warning: '#FBBF24',
    info: '#3B82F6',

    // Charts
    chartBiogas: '#FBBF24',
    chartBiomethane: '#14B8A6',
    chartEnergy: '#4c3fe1ff',

    // Borders
    border: '#333333',
    borderLight: '#2A2A2A',

    // Refinery status
    statusFailure: '#FF4D4D',
    statusOff: '#8B92A0',
    statusStandby: '#FFA726',
    statusAutoCycle: '#00FFD0',
  },

  green: {
    // Backgrounds
    background: '#0F2621',
    backgroundSecondary: '#1A3D35',
    backgroundTertiary: '#255248',

    // Text
    text: '#FFFFFF',
    textSecondary: '#C0D9D0',
    textTertiary: '#7A9B8E',

    // Primary
    primary: '#1DD1B0',
    primaryLight: '#5FE8D3',
    primaryDark: '#0BB89B',

    // Status
    success: '#10B981',
    error: '#EF4444',
    warning: '#FBBF24',
    info: '#3B82F6',

    // Charts
    chartBiogas: '#FBBF24',
    chartBiomethane: '#5FE8D3',
    chartEnergy: '#3e2fdcff',

    // Borders
    border: '#2F5A50',
    borderLight: '#255248',

    // Refinery status
    statusFailure: '#FF4D4D',
    statusOff: '#8B92A0',
    statusStandby: '#FFA726',
    statusAutoCycle: '#5FE8D3',
  },

  white: {
    // Backgrounds
    background: '#FFFFFF',
    backgroundSecondary: '#F5F5F5',
    backgroundTertiary: '#E5E5E5',

    // Text
    text: '#0A0A0A',
    textSecondary: '#666666',
    textTertiary: '#999999',

    // Primary
    primary: '#069782',
    primaryLight: '#08B89B',
    primaryDark: '#045A4E',

    // Status
    success: '#059669',
    error: '#DC2626',
    warning: '#D97706',
    info: '#2563EB',

    // Charts
    chartBiogas: '#D97706',
    chartBiomethane: '#0D9488',
    chartEnergy: '#4F46E5',

    // Borders
    border: '#D4D4D4',
    borderLight: '#E5E5E5',

    // Refinery status (adapted for white theme)
    statusFailure: '#DC2626',
    statusOff: '#6B7280',
    statusStandby: '#EA580C',
    statusAutoCycle: '#059669',
  },
};
