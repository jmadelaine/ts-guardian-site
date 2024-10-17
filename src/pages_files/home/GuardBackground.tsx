import React from 'react'
import { useTheme } from '../../theme/ThemeContext'
import { Block } from 'baselift'

const shuffle = (array: any[]) => {
  const newArr = [...array]

  var currentIndex = newArr.length,
    temporaryValue,
    randomIndex

  // While there remain elements to shuffle...
  while (0 !== currentIndex) {
    // Pick a remaining element...
    randomIndex = Math.floor(Math.random() * currentIndex)
    currentIndex -= 1

    // And swap it with the current element.
    temporaryValue = newArr[currentIndex]
    newArr[currentIndex] = newArr[randomIndex]
    newArr[randomIndex] = temporaryValue
  }

  return newArr
}

const guardText = [
  `isInstanceOf(RegExp)`,
  `isInstanceOf(Date)`,
  `is([isString, isNumber])`,
  `is([isBoolean, isBoolean])`,
  `is([isNumber, isStringOrUndefined])`,
  `isArrayOf(isStringOrNumber)`,
  `isArrayOf(is('string').or('number'))`,
  `isArrayOf('string').orArrayOf('number')`,
  `isUndefined.orArrayOf('boolean')`,
  `isArrayOf('boolean')`,
  `isArrayOf('bigint')`,
  `isArrayOf('null')`,
  `isArrayOf('number')`,
  `isArrayOf('string')`,
  `isArrayOf('symbol')`,
  `isArrayOf('undefined')`,
  `is('boolean')`,
  `is('bigint')`,
  `is('null')`,
  `is('number')`,
  `is('string')`,
  `is('symbol')`,
  `is('undefined')`,
  `is('boolean').or('undefined')`,
  `is('null').or('undefined')`,
  `is('number').or('bigint')`,
  `is('string').or('number')`,
  `isBoolean`,
  `isBigint`,
  `isNull`,
  `isNumber`,
  `isString`,
  `isSymbol`,
  `isUndefined`,
  `isBooleanOrNull`,
  `isBigintOrNull`,
  `isNumberOrNull`,
  `isStringOrNull`,
  `isSymbolOrNull`,
  `isBooleanOrUndefined`,
  `isBigintOrUndefined`,
  `isNumberOrUndefined`,
  `isStringOrUndefined`,
  `isSymbolOrUndefined`,
  `isNullOrUndefined`,
]

const createLines = (texts: string[], lineCount: number) => {
  const lines = []

  for (let i = 0; i < lineCount; ++i) {
    lines.push(shuffle(texts))
  }

  return lines
}

const lines = createLines(guardText, 20)

export const GuardBackgroundText = () => {
  const { theme, isDarkMode } = useTheme()

  const backgroundColor = isDarkMode ? theme.colors.neutral[10] : theme.colors.neutral[0]

  return (
    <Block
      css={{
        position: 'absolute',
        pointerEvents: 'none',
        userSelect: 'none',
        top: 0,
        left: 0,
        overflow: 'hidden',
        blockSize: '100%',
        inlineSize: '100%',
      }}
    >
      <Block
        css={{
          position: 'absolute',
          fontFamily: 'monospace',
          fontSize: theme.fontSizes.xl,
          lineHeight: theme.fontSizes.xl,
          opacity: isDarkMode ? 0.3 : 0.5,
          top: 0,
          left: '50%',
          transform: `translate(-50%, calc(-${theme.fontSizes.xl} * 0.7))`,
        }}
      >
        <Block>
          {lines.map((l, i) => (
            <Block
              css={{
                whiteSpace: 'nowrap',
              }}
            >
              {l.map((t, ii) => (
                <span
                  css={{
                    color: [
                      theme.colors.neutral[80],
                      theme.colors.primary.shade,
                      theme.colors.neutral[60],
                      theme.colors.neutral[90],
                      theme.colors.primary.base,
                      theme.colors.neutral[70],
                      theme.colors.primary.tint,
                      theme.colors.neutral[60],
                    ][(ii + i * i) % 8],
                  }}
                >
                  {t}
                </span>
              ))}
            </Block>
          ))}
        </Block>
      </Block>
      <Block
        css={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          background: `linear-gradient(90deg, ${backgroundColor} 0%, ${backgroundColor} 44%, transparent 66%, ${backgroundColor} 88%, ${backgroundColor} 100%)`,
        }}
      />
    </Block>
  )
}
