'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

export type NotifyState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function joinLaunchList(
  _previousState: NotifyState,
  formData: FormData,
): Promise<NotifyState> {
  const emailValue = formData.get('email')
  const firstNameValue = formData.get('firstName')
  const companyValue = formData.get('company')

  if (typeof companyValue === 'string' && companyValue.length > 0) {
    return { status: 'success', message: 'You’re on the launch list.' }
  }

  const email = typeof emailValue === 'string' ? emailValue.trim().toLowerCase() : ''
  const firstName = typeof firstNameValue === 'string' ? firstNameValue.trim().slice(0, 80) : ''

  if (!emailPattern.test(email) || email.length > 254) {
    return { status: 'error', message: 'Enter a valid email address.' }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'launch-notifications',
      data: { email, firstName: firstName || undefined },
      overrideAccess: false,
    })

    return {
      status: 'success',
      message: 'You’re on the list. We’ll email you when MyTripRaja™ is ready.',
    }
  } catch (error) {
    const duplicate = error instanceof Error && /unique|duplicate|already/i.test(error.message)
    return {
      status: duplicate ? 'success' : 'error',
      message: duplicate
        ? 'You’re already on the launch list—we haven’t forgotten you.'
        : 'We couldn’t save your request right now. Please try again.',
    }
  }
}
