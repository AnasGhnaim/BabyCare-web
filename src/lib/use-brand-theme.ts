import { useLayoutEffect } from 'react'
import { brandCssVars, isDefaultBrand, type BrandColors } from './brand'

/**
 * Paints the app in a nursery's colors while mounted. Set on <html> rather than a wrapper
 * so dialogs and menus, which render in portals, follow too.
 */
export function useBrandTheme(colors: BrandColors | undefined) {
  const primaryColor = colors?.primaryColor
  const accentColor = colors?.accentColor
  useLayoutEffect(() => {
    if (!primaryColor || !accentColor || isDefaultBrand({ primaryColor, accentColor })) return
    const vars = Object.entries(brandCssVars({ primaryColor, accentColor })) as [string, string][]
    const { style } = document.documentElement
    for (const [name, value] of vars) style.setProperty(name, value)
    return () => {
      for (const [name] of vars) style.removeProperty(name)
    }
  }, [primaryColor, accentColor])
}
