const palette = {
  primary: '#7438E8',
  primaryLight: '#AB78FA',
  primaryDark: '#5924BE',
  primarySubtle: '#F2EAFE',
  primaryDeep: '#381477',
  softLilac: '#D9C2FF',
  primaryPressedLight: '#C49CFF'
} as const

export const colors = {
  ...palette,

  themes: {
    light: {
      background: '#FFFFFF',
      text: '#171717',
      textSecondary: '#666666',
      textMuted: '#888888',

      primary: palette.primary,
      primaryPressed: palette.primaryDark,
      primaryText: '#FFFFFF',

      secondary: palette.softLilac,
      secondaryText: palette.primaryDeep
    },

    dark: {
      background: '#121212',
      text: '#F5F5F5',
      textSecondary: '#BDBDBD',
      textMuted: '#999999',

      primary: palette.primaryLight,
      primaryPressed: palette.primaryPressedLight,
      primaryText: '#211037',

      secondary: '#332244',
      secondaryText: '#F5F5F5'
    }
  }
} as const
