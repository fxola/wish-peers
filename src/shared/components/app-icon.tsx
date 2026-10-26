import React from 'react'
import { Lucide } from '@react-native-vector-icons/lucide'
import type { ComponentProps } from 'react'
import { colors } from '../theme/colors'
import { useThemeColors } from '../hooks/useThemeColors'

export type IconName = ComponentProps<typeof Lucide>['name']

type ThemeColor = keyof typeof colors.themes.light
type BrandColor = Exclude<keyof typeof colors, 'themes'>
type IconColor = ThemeColor | BrandColor

interface Props {
  name: IconName
  size?: number
  color?: IconColor
  customColor?: string
}

export function AppIcon({ name, size = 24, color = 'text', customColor }: Props) {
  const theme = useThemeColors()
  const defaultColor = color in theme ? theme[color as ThemeColor] : colors[color as BrandColor]

  return <Lucide name={name} size={size} color={customColor ?? defaultColor} />
}
