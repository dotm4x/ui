import type { ReactElement } from 'react'

import { useMessages } from '../../../internal/i18n/messages.js'
import { Button } from '../../button/button.js'
import { Popover } from '../../popover/popover.js'
import { formatDisplay } from '../helpers/format.js'
import {
  firstEnabledHour,
  hours12,
  hours24,
  inRange,
  pad,
  parseTime,
  periodHours,
  to12,
} from '../helpers/time.js'
import type { TimePickerState } from '../hooks/use-time-picker.js'
import { messages } from '../messages.js'

import { TimeColumn, TimeOption } from './columns.js'

interface TimePickerPopupProps {
  picker: TimePickerState
  presets: readonly string[]
}

export function TimePickerPopup({ picker, presets }: TimePickerPopupProps): ReactElement {
  const text = useMessages(messages)

  const {
    format,
    constraints,
    dayPeriods,
    selectedHour,
    selectedMinute,
    selectedPeriod,
    minuteChoices,
    hovered,
    setHovered,
    selectHour,
    selectHour12,
    selectMinute,
    selectPeriod,
    selectTime,
    isHourEnabled,
    isHour12Enabled,
    isMinuteEnabled,
    hourName,
    minuteName,
    periodName,
  } = picker
  const hoverProps = (key: string) => ({
    highlighted: hovered === key,
    onHover: (hovering: boolean) => {
      setHovered(hovering ? key : null)
    },
  })

  return (
    <Popover.Content
      aria-label={text.chooseTime}
      align="start"
      className="frontier-time-picker__popup"
    >
      <div className="frontier-time-picker__panel">
        <TimeColumn legend={text.hour}>
          {format === '24h'
            ? hours24.map((hour) => (
                <TimeOption
                  key={hour}
                  name={hourName}
                  value={String(hour)}
                  label={pad(hour)}
                  checked={selectedHour === hour}
                  disabled={!isHourEnabled(hour)}
                  {...hoverProps(`hour-${String(hour)}`)}
                  onSelect={() => {
                    selectHour(hour)
                  }}
                />
              ))
            : hours12.map((hour12) => (
                <TimeOption
                  key={hour12}
                  name={hourName}
                  value={String(hour12)}
                  label={pad(hour12)}
                  checked={selectedHour !== undefined && to12(selectedHour) === hour12}
                  disabled={!isHour12Enabled(hour12)}
                  {...hoverProps(`hour-${String(hour12)}`)}
                  onSelect={() => {
                    selectHour12(hour12)
                  }}
                />
              ))}
        </TimeColumn>
        <TimeColumn legend={text.minute}>
          {minuteChoices.map((minute) => (
            <TimeOption
              key={minute}
              name={minuteName}
              value={String(minute)}
              label={pad(minute)}
              checked={selectedMinute === minute}
              disabled={!isMinuteEnabled(minute)}
              {...hoverProps(`minute-${String(minute)}`)}
              onSelect={() => {
                selectMinute(minute)
              }}
            />
          ))}
        </TimeColumn>
        {format === '12h' && (
          <TimeColumn legend="AM/PM">
            {(['am', 'pm'] as const).map((period) => (
              <TimeOption
                key={period}
                name={periodName}
                value={period}
                label={dayPeriods[period]}
                checked={selectedPeriod === period}
                disabled={firstEnabledHour(constraints, periodHours(period)) === undefined}
                {...hoverProps(`period-${period}`)}
                onSelect={() => {
                  selectPeriod(period)
                }}
              />
            ))}
          </TimeColumn>
        )}
      </div>
      <div className="frontier-time-picker__footer">
        {presets.map((preset) => {
          const time = parseTime(preset)

          return (
            <Button
              key={preset}
              disabled={time === undefined || !inRange(constraints, time)}
              size="small"
              variant="ghost"
              onClick={() => {
                if (time !== undefined) {
                  selectTime(time)
                }
              }}
            >
              {time === undefined ? preset : formatDisplay(time, format, dayPeriods)}
            </Button>
          )
        })}
        <Button
          className="frontier-time-picker__now"
          size="small"
          variant="outline"
          onClick={() => {
            const now = new Date()
            const minutes = now.getHours() * 60 + now.getMinutes()
            selectTime(minutes - (minutes % constraints.step))
          }}
        >
          {text.now}
        </Button>
      </div>
    </Popover.Content>
  )
}
