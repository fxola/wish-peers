import React from 'react'
import { Text, TextProps, TextStyle, StyleProp } from 'react-native'
import { typography, TypographyVariant } from '../theme/typography'
import { colors } from '../theme/colors'
import { useThemeColors } from '../hooks/useThemeColors'

type ThemeColor = keyof typeof colors.themes.light
type BrandColor = Exclude<keyof typeof colors, 'themes'>
type TextColor = ThemeColor | BrandColor

interface Props extends TextProps {
  variant?: TypographyVariant
  color?: TextColor
  customColor?: string
  style?: StyleProp<TextStyle>
}

export function AppText({
  variant = 'body',
  color = 'text',
  customColor,
  style,
  children,
  ...props
}: Props) {
  const theme = useThemeColors()
  const defaultColor = color in theme ? theme[color as ThemeColor] : colors[color as BrandColor]
  const resolvedColor = customColor ?? defaultColor

  return (
    <Text
      {...props}
      maxFontSizeMultiplier={1.3}
      style={[typography[variant], { color: resolvedColor, includeFontPadding: false }, style]}
    >
      {children}
    </Text>
  )
}
