import {
  Button,
  Card,
  Checkbox,
  Inline,
  Input,
  InputOTP,
  PasswordInput,
  Stack,
  Tabs,
} from '@dotm4x/ui'
import { type SyntheticEvent, useState } from 'react'

export default function SignIn() {
  const [tab, setTab] = useState('sign-in')
  const [step, setStep] = useState<'form' | 'code' | 'done'>('form')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')

  const heading = {
    form: ['Welcome', 'Sign in or create an account.'],
    code: ['Check the email', `Enter the six digits sent to ${email}.`],
    done: [name ? `Welcome, ${name}` : 'Welcome back', 'Signed in.'],
  }[step]

  // The browser checks the fields before it lets a form go.
  function submit(event: SyntheticEvent) {
    event.preventDefault()
    setStep(tab === 'register' && step === 'form' ? 'code' : 'done')
  }

  const emailField = (
    <Input
      label="Email"
      type="email"
      autoComplete="email"
      required
      value={email}
      onChange={(event) => {
        setEmail(event.target.value)
      }}
    />
  )

  return (
    <Inline
      style={{
        inlineSize: '100%',
        blockSize: 'var(--block-height, 40rem)',
        border: 'var(--block-border, var(--m4x-border-width) solid var(--m4x-color-border))',
        borderRadius: 'var(--block-radius, var(--m4x-radius-lg))',
        overflow: 'auto',
      }}
      gap={0}
    >
      <Card style={{ inlineSize: 'calc(100% - 2rem)', maxInlineSize: '24rem', margin: 'auto' }}>
        <Card.Header>
          <Card.Title>{heading[0]}</Card.Title>
          <Card.Description>{heading[1]}</Card.Description>
        </Card.Header>
        <Card.Content>
          {step === 'form' && (
            <Tabs
              value={tab}
              onValueChange={(value) => {
                setTab(String(value))
              }}
            >
              <Tabs.List aria-label="Access">
                <Tabs.Trigger value="sign-in">Sign in</Tabs.Trigger>
                <Tabs.Trigger value="register">Create account</Tabs.Trigger>
              </Tabs.List>
              <Tabs.Content value="sign-in">
                <Stack render={<form onSubmit={submit} />}>
                  {emailField}
                  <PasswordInput label="Password" autoComplete="current-password" required />
                  <Checkbox label="Remember me" />
                  <Button type="submit">Sign in</Button>
                </Stack>
              </Tabs.Content>
              <Tabs.Content value="register">
                <Stack render={<form onSubmit={submit} />}>
                  <Input
                    label="Name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value)
                    }}
                  />
                  {emailField}
                  <PasswordInput
                    label="Password"
                    description="At least 8 characters."
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />
                  <Checkbox label="I accept the terms" required />
                  <Button type="submit">Create account</Button>
                </Stack>
              </Tabs.Content>
            </Tabs>
          )}
          {step === 'code' && (
            <Stack render={<form onSubmit={submit} />}>
              <InputOTP label="Verification code" value={code} onValueChange={setCode} />
              <Button type="submit" disabled={code.length < 6}>
                Verify
              </Button>
            </Stack>
          )}
          {step === 'done' && (
            <Stack role="status">
              <Button
                variant="outline"
                onClick={() => {
                  setStep('form')
                  setCode('')
                }}
              >
                Sign out
              </Button>
            </Stack>
          )}
        </Card.Content>
      </Card>
    </Inline>
  )
}
