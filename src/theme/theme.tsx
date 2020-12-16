const lightModeColors = {
  primary: '#30DB75',
  secondary: '#F7F757',
  neutral: {
    base: '#ffffff',
    contrast: '#171c21',
  },
}

const darkModeColors: typeof lightModeColors = {
  primary: '#30DB75',
  secondary: '#F7F757',
  neutral: {
    base: '#171c21',
    contrast: '#ffffff',
  },
}

const fontSizes = {
  base: 1,
  unit: 'rem',
  values: {
    xxs: 0.375,
    xs: 0.5,
    sm: 0.75,
    md: 1,
    lg: 1.4375,
    xl: 2,
    xxl: 2.8125,
    xxxl: 4,
    xxxxl: 5.625,
  },
}

const space = {
  base: 0.5,
  unit: 'rem',
  values: {
    xs: 0.5,
    sm: 1,
    md: 2,
    lg: 4,
    xl: 8,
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
