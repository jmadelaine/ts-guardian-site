import { theme } from './theme'

const buildSpace = (space: typeof theme.space) => {
  const { base, unit, values } = space

  const spaceKeys = Object.keys(values) as (keyof typeof values)[]
  const spaces = spaceKeys.reduce<Record<keyof typeof values, string>>((res, k) => {
    res[k] = `${base * values[k]}${unit}`
    return res
  }, {} as Record<keyof typeof values, string>)

  return Object.assign(
    (...args: ('0' | keyof typeof values)[]) =>
      args.map(s => (s === '0' ? '0' : values[s])).join(' '),
    spaces
  )
}

const buildFontSizes = (fontSizes: typeof theme.fontSizes) => {
  const { base, unit, values } = fontSizes

  return (Object.keys(values) as (keyof typeof values)[]).reduce<
    Record<keyof typeof values, string>
  >((res, k) => {
    res[k] = `${base * values[k]}${unit}`
    return res
  }, {} as Record<keyof typeof values, string>)
}

const buildColors = (colors: typeof theme.colors.dark) => {
  const { neutral, ...otherColors } = colors

  const generatedColors = Object.keys(otherColors).reduce<
    Record<
      keyof typeof otherColors,
      {
        base: string
        contrast: string
        shade: string
        tint: string
      }
    >
  >((res, k) => {
    res[k as keyof typeof otherColors] = {
      base: `var(--color-${k}-base)`,
      contrast: `var(--color-${k}-contrast)`,
      shade: `var(--color-${k}-shade)`,
      tint: `var(--color-${k}-tint)`,
    }
    return res
  }, {} as any)

  const generatedNeutrals = {
    0: 'var(--color-neutral-0)',
    10: 'var(--color-neutral-10)',
    20: 'var(--color-neutral-20)',
    30: 'var(--color-neutral-30)',
    40: 'var(--color-neutral-40)',
    50: 'var(--color-neutral-50)',
    60: 'var(--color-neutral-60)',
    70: 'var(--color-neutral-70)',
    80: 'var(--color-neutral-80)',
    90: 'var(--color-neutral-90)',
    100: 'var(--color-neutral-100)',
  }

  return {
    ...generatedColors,
    neutral: generatedNeutrals,
  }
}

export const buildTheme = (themeBase: typeof theme) => {
  return {
    space: buildSpace(themeBase.space),
    fontSizes: buildFontSizes(themeBase.fontSizes),
    colors: buildColors(themeBase.colors.dark),
  }
}
