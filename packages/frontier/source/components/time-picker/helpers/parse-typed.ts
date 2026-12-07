import type { DayPeriodLabels, TimePickerFormat } from '../types.js'

const plain = (text: string): string => text.toLowerCase().replaceAll(/[^\p{L}\p{N}:]/gu, '')

/**
 * Reads what people type, such as `930`, `9:30`, `14.30`, or `2:30 pm`, as minutes of the day.
 * Returns nothing when it is not a time.
 */
export function parseTyped(
  text: string,
  format: TimePickerFormat,
  dayPeriods: DayPeriodLabels,
): number | undefined {
  // `14.30` is a time too; the dots of `p. m.` are dropped with the rest of the punctuation.
  const typed = plain(text.replace(/(\d)\.(\d)/, '$1:$2'))
  const [, hours = '', minutes = '', rest = ''] = /^(\d{1,2}):?(\d{2})?(\D*)$/.exec(typed) ?? []

  if (!hours) {
    return undefined
  }

  const isPeriod = (period: 'am' | 'pm'): boolean =>
    rest !== '' && [period, period.slice(0, 1), plain(dayPeriods[period])].includes(rest)
  const pm = isPeriod('pm')
  const period = pm || isPeriod('am')
  let hour = Number(hours)
  const minute = Number(minutes || '0')

  if ((rest !== '' && !period) || minute > 59) {
    return undefined
  }

  if (period) {
    if (hour < 1 || hour > 12) {
      return undefined
    }

    hour = (hour % 12) + (pm ? 12 : 0)
  } else if (hour > 23 || (format === '12h' && hour === 0)) {
    return undefined
  }

  return hour * 60 + minute
}
