import type { Meta, StoryObj } from '@storybook/react-vite'

import { CheckboxGroup } from '../../selection/checkbox-group/checkbox-group.js'
import { Checkbox } from '../../selection/checkbox/checkbox.js'
import { RadioGroup, RadioGroupItem } from '../../selection/radio-group/radio-group.js'
import { Field } from '../field/field.js'

import { Fieldset } from './fieldset.js'

const meta = {
  parameters: {
    layout: 'centered',
  },
  title: 'Components/Fieldset',
  component: Fieldset,
  tags: ['autodocs'],
  render: (args) => (
    <Fieldset {...args}>
      <Fieldset.Legend>Contact</Fieldset.Legend>
      <Field>
        <Field.Label>Email</Field.Label>
        <Field.Box>
          <Field.Control type="email" />
        </Field.Box>
      </Field>
      <Field>
        <Field.Label>Phone</Field.Label>
        <Field.Box>
          <Field.Control type="tel" />
        </Field.Box>
      </Field>
    </Fieldset>
  ),
} satisfies Meta<typeof Fieldset>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'The default fieldset grouping related fields under a shared legend.',
      },
    },
  },
}

export const Fields: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Fieldsets can group multiple form fields together.',
      },
    },
  },
  render: () => (
    <Fieldset>
      <Fieldset.Legend>Shipping address</Fieldset.Legend>
      <Field>
        <Field.Label>Street</Field.Label>
        <Field.Box>
          <Field.Control />
        </Field.Box>
      </Field>
      <Field>
        <Field.Label>City</Field.Label>
        <Field.Box>
          <Field.Control />
        </Field.Box>
      </Field>
    </Fieldset>
  ),
}

export const Checkboxes: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Fieldsets can combine fields with checkbox groups.',
      },
    },
  },
  render: () => (
    <Fieldset>
      <Fieldset.Legend>Account</Fieldset.Legend>
      <Field>
        <Field.Label>Display name</Field.Label>
        <Field.Box>
          <Field.Control defaultValue="Ana Torres" />
        </Field.Box>
      </Field>
      <CheckboxGroup label="Notifications" defaultValue={['email']}>
        <CheckboxGroup.Item value="email" label="Email notifications" />
        <CheckboxGroup.Item value="push" label="Push notifications" />
      </CheckboxGroup>
    </Fieldset>
  ),
}

export const Radios: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Fieldsets can combine fields with radio groups.',
      },
    },
  },
  render: () => (
    <Fieldset>
      <Fieldset.Legend>Account</Fieldset.Legend>
      <Field>
        <Field.Label>Display name</Field.Label>
        <Field.Box>
          <Field.Control defaultValue="Ana Torres" />
        </Field.Box>
      </Field>
      <RadioGroup label="Digest" defaultValue="daily">
        <RadioGroupItem value="instant" label="Instant" />
        <RadioGroupItem value="daily" label="Daily digest" />
        <RadioGroupItem value="weekly" label="Weekly summary" />
      </RadioGroup>
    </Fieldset>
  ),
}

export const Disabled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Disabling a fieldset disables all controls inside it.',
      },
    },
  },
  render: () => (
    <Fieldset disabled>
      <Fieldset.Legend>Billing</Fieldset.Legend>
      <Field>
        <Field.Label>Card number</Field.Label>
        <Field.Box>
          <Field.Control />
        </Field.Box>
      </Field>
      <Checkbox label="Save card for future purchases" />
    </Fieldset>
  ),
}

export const Form: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Multiple fieldsets combined into a complete form layout.',
      },
    },
  },
  render: () => (
    <form
      onSubmit={(event) => {
        event.preventDefault()
      }}
      style={{ display: 'grid', gap: '24px', maxWidth: '420px' }}
    >
      <Fieldset>
        <Fieldset.Legend>Account</Fieldset.Legend>
        <Field>
          <Field.Label>Username</Field.Label>
          <Field.Box>
            <Field.Control autoComplete="username" />
          </Field.Box>
        </Field>
        <Field>
          <Field.Label>Email</Field.Label>
          <Field.Box>
            <Field.Control type="email" autoComplete="email" />
          </Field.Box>
          <Field.Description>We use it for sign-in alerts.</Field.Description>
        </Field>
      </Fieldset>
      <Fieldset>
        <Fieldset.Legend>Notifications</Fieldset.Legend>
        <CheckboxGroup label="Channels" defaultValue={['email']}>
          <CheckboxGroup.Item value="email" label="Email" />
          <CheckboxGroup.Item value="push" label="Push" />
        </CheckboxGroup>
        <RadioGroup label="Digest" defaultValue="weekly">
          <RadioGroupItem value="daily" label="Daily" />
          <RadioGroupItem value="weekly" label="Weekly" />
        </RadioGroup>
      </Fieldset>
    </form>
  ),
}
