import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ChoicePickerBaseProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'defaultValue' | 'type' | 'value'
> & {
  /** Visible name of the field, also the title of the dialog. */
  label: ReactNode
  /**
   * Closes the dialog when an option is pressed. When it stays, a Done button closes it.
   * @default `true` for `single`, `false` for `multiple`
   */
  closeOnSelect?: boolean | undefined
  /**
   * How many previews the field stacks before it counts the rest, as `+2`.
   * @default `2`
   */
  maxPreviews?: number | undefined
  /** Help shown under the title of the dialog. */
  description?: ReactNode | undefined
  /**
   * Shown while nothing is chosen.
   * @default The word for `'Choose'` in the language
   */
  placeholder?: string | undefined
  /** The options, as `ChoicePicker.Option` elements, or inside `ChoicePicker.Group`. */
  children?: ReactNode | undefined
}

/** Props for {@link ChoicePicker}. */
export type ChoicePickerProps = ChoicePickerBaseProps &
  (
    | {
        /**
         * `single` takes one option and closes. `multiple` takes one from each group.
         * @default `'single'`
         */
        type?: 'single' | undefined
        /** The chosen option, for controlled use. */
        value?: string | undefined
        /** The option chosen at first. */
        defaultValue?: string | undefined
        /** Called with the chosen option. */
        onValueChange?: ((value: string) => void) | undefined
      }
    | {
        type: 'multiple'
        value?: readonly string[] | undefined
        defaultValue?: readonly string[] | undefined
        onValueChange?: ((value: string[]) => void) | undefined
      }
  )

/** Props for `ChoicePicker.Option`. */
export interface ChoicePickerOptionProps {
  /** Tells the option apart from the others. */
  value: string
  /** Name of the option. */
  children: ReactNode
  /** A few words about the option, under its name. */
  description?: ReactNode | undefined
  /** Small picture of the option, shown in the dialog and in the field. */
  preview?: ReactNode | undefined
  /** A `Badge` over the corner of the option, such as a count or a point. */
  badge?: ReactNode | undefined
}

/** Props for `ChoicePicker.Group`, a category of the dialog. */
export interface ChoicePickerGroupProps {
  /** Name of the category, shown as its tab. */
  label: string
  /** A `Badge` beside the name of the tab. */
  badge?: ReactNode | undefined
  /** Its `ChoicePicker.Option` elements. */
  children?: ReactNode | undefined
}
