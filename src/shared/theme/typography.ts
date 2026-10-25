import { Platform, TextStyle } from 'react-native'

export const fonts = {
  main: 'LuckiestGuy_400Regular',
  regular: 'PTSansCaption_400Regular'
} as const

export const typography = {
  display: {
    fontFamily: fonts.main,
    fontSize: 40,
    lineHeight: 42,
    marginBottom: Platform.select({ ios: -7, android: -9 })
  },
  heading: {
    fontFamily: fonts.main,
    fontSize: 28,
    lineHeight: 30,
    marginBottom: Platform.select({ ios: -7, android: -9 })
  },
  subheading: {
    fontFamily: fonts.main,
    fontSize: 20,
    lineHeight: 22,
    marginBottom: Platform.select({ ios: -5, android: -7 })
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 26
  },
  label: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20
  },
  caption: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18
  }
} satisfies Record<string, TextStyle>

export type TypographyVariant = keyof typeof typography
