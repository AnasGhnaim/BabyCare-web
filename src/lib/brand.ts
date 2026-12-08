import type { CSSProperties } from 'react'
import { z } from 'zod'

/** BabyCare's own colors: a nursery that sets none looks like the platform. */
export const DEFAULT_BRAND = { primaryColor: '#2f6b5e', accentColor: '#c9a66b' } as const

const WHITE = '#ffffff'
/** Design-system foreground, used on light brand colors. */
const INK = '#1f2a2e'
/** Primary is used for links and small text on white, so it needs body-text contrast (WCAG AA). */
export const MIN_PRIMARY_CONTRAST = 4.5

type Rgb = [number, number, number]

const toRgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb

/** Space-separated channels, the format of the CSS tokens in styles/index.css. */
const channels = (rgb: Rgb) => rgb.map(Math.round).join(' ')

const mix = (rgb: Rgb, other: Rgb, amount: number): Rgb =>
  rgb.map((value, i) => value + (other[i]! - value) * amount) as Rgb

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map((value) => {
    const c = value / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as Rgb
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(a: string, b: string) {
  const [light, dark] = [luminance(toRgb(a)), luminance(toRgb(b))].sort((x, y) => y - x) as [number, number]
  return (light + 0.05) / (dark + 0.05)
}

/** White or ink, whichever reads better on the color. */
export const readableOn = (hex: string) => (contrastRatio(hex, WHITE) >= contrastRatio(hex, INK) ? WHITE : INK)

/** Messages are i18n keys. Stored lower-case. */
export const hexColorSchema = z
  .string()
  .trim()
  .regex(/^#[0-9a-f]{6}$/i, 'validation.color')
  .transform((value) => value.toLowerCase())

export const primaryColorSchema = hexColorSchema.refine(
  (value) => contrastRatio(value, WHITE) >= MIN_PRIMARY_CONTRAST,
  'validation.colorTooLight',
)

export interface BrandColors {
  primaryColor: string
  accentColor: string
}

const isHex = (value: string) => /^#[0-9a-f]{6}$/i.test(value)

/**
 * Overrides of the design tokens for a nursery's colors. Hover and tint are derived
 * the way the defaults are (hover ≈ 22% darker, tint ≈ 88% lighter).
 * Invalid colors (mid-typing in a form) fall back to the defaults.
 */
export function brandCssVars({ primaryColor, accentColor }: BrandColors): CSSProperties {
  const primary = isHex(primaryColor) ? primaryColor : DEFAULT_BRAND.primaryColor
  const accent = isHex(accentColor) ? accentColor : DEFAULT_BRAND.accentColor
  const rgb = toRgb(primary)
  return {
    '--primary': channels(rgb),
    '--primary-hover': channels(mix(rgb, [0, 0, 0], 0.22)),
    '--primary-tint': channels(mix(rgb, [255, 255, 255], 0.88)),
    '--primary-foreground': channels(toRgb(readableOn(primary))),
    '--ring': channels(rgb),
    '--accent': channels(toRgb(accent)),
    '--accent-foreground': channels(toRgb(readableOn(accent))),
  } as CSSProperties
}

export const isDefaultBrand = ({ primaryColor, accentColor }: BrandColors) =>
  primaryColor === DEFAULT_BRAND.primaryColor && accentColor === DEFAULT_BRAND.accentColor
