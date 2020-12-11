const lightModeColors = {
  primary: '#3ee681',
  secondary: '#ffff66',
  neutral: {
    base: '#ffffff',
    contrast: '#232b33',
  },
}

const darkModeColors: typeof lightModeColors = {
  primary: '#3ee681',
  secondary: '#ffff66',
  neutral: {
    base: '#232b33',
    contrast: '#ffffff',
  },
}

const fontSizes = {
  base: 1,
  unit: 'rem',
  values: {
    xxs: 0.5625,
    xs: 0.6875,
    sm: 0.8125,
    md: 1,
    lg: 1.1875,
    xl: 1.5,
    xxl: 1.875,
    xxxl: 2.5,
    xxxxl: 3.25,
  },
}

const space = {
  base: 0.5,
  unit: 'rem',
  values: {
    xs: 0.5,
    sm: 1,
    md: 2,
    lg: 3,
    xl: 6,
  },
}

export const theme = {
  colors: {
    dark: darkModeColors,
    light: lightModeColors,
  },
  fontSizes,
  space,
}
