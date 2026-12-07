import { useState } from 'react'
import { OtpStep } from '../components/OtpStep'
import { PhoneStep } from '../components/PhoneStep'

export function LoginPage() {
  const [phone, setPhone] = useState('')
  const [step, setStep] = useState<'phone' | 'otp'>('phone')

  if (step === 'otp') return <OtpStep phone={phone} onChangePhone={() => setStep('phone')} />

  return (
    <PhoneStep
      defaultPhone={phone}
      onSent={(sentTo) => {
        setPhone(sentTo)
        setStep('otp')
      }}
    />
  )
}
