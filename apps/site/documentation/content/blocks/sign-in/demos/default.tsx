import { Button, Card, Checkbox, Input, InputOTP, PasswordInput, Tabs } from '@rayscale/frontier'
import { type SyntheticEvent, useState } from 'react'

// The same frame as the sidebar examples. Full screen, it has no edges.
const frame = {
  display: 'flex',
  inlineSize: '100%',
  blockSize: 'var(--block-height, 40rem)',
  border: 'var(--block-border, var(--frontier-border-width) solid var(--frontier-color-border))',
  borderRadius: 'var(--block-radius, var(--frontier-radius-lg))',
  overflow: 'auto',
}

const column = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--frontier-spacing-4)',
} as const

export default function SignIn() {
  const [tab, setTab] = useState('sign-in')
  const [step, setStep] = useState<'form' | 'code' | 'done'>('form')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')

  const heading = {
    form: ['Welcome', 'Sign in or create your account.'],
    code: ['Check your email', `Enter the six digits sent to ${email}.`],
    done: [name ? `Welcome, ${name}` : 'Welcome back', 'You are signed in.'],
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
    <div style={frame}>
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
                <form onSubmit={submit} style={column}>
                  {emailField}
                  <PasswordInput label="Password" autoComplete="current-password" required />
                  <Checkbox label="Remember me" />
                  <Button type="submit">Sign in</Button>
                </form>
              </Tabs.Content>
              <Tabs.Content value="register">
                <form onSubmit={submit} style={column}>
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
                </form>
              </Tabs.Content>
            </Tabs>
          )}
          {step === 'code' && (
            <form onSubmit={submit} style={column}>
              <InputOTP label="Verification code" value={code} onValueChange={setCode} />
              <Button type="submit" disabled={code.length < 6}>
                Verify
              </Button>
            </form>
          )}
          {step === 'done' && (
            <div role="status" style={column}>
              <Button
                variant="outline"
                onClick={() => {
                  setStep('form')
                  setCode('')
                }}
              >
                Sign out
              </Button>
            </div>
          )}
        </Card.Content>
      </Card>
    </div>
  )
}
