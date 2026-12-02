'use client'

import { useActionState } from 'react'
import { joinLaunchList, type NotifyState } from '@/app/(frontend)/actions'

const initialState: NotifyState = { status: 'idle', message: '' }

export default function NotifyForm() {
  const [state, formAction, pending] = useActionState(joinLaunchList, initialState)

  if (state.status === 'success') {
    return (
      <div className="notify-success" role="status">
        <span>✓</span>
        <div>
          <b>You’re on the Raja list.</b>
          <p>{state.message}</p>
        </div>
      </div>
    )
  }

  return (
    <form action={formAction} className="notify-form">
      <div className="notify-name">
        <label htmlFor="firstName">First name <span>optional</span></label>
        <input id="firstName" name="firstName" maxLength={80} placeholder="Riya" autoComplete="given-name" />
      </div>
      <div className="notify-email">
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" required maxLength={254} placeholder="you@example.com" autoComplete="email" />
      </div>
      <input className="honeypot" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="notify-submit" type="submit" disabled={pending}>
        <span>{pending ? 'Saving your seat…' : 'Notify Me'}</span>
        <i aria-hidden="true">→</i>
      </button>
      {state.status === 'error' && <p className="notify-error" role="alert">{state.message}</p>}
      <p className="notify-privacy">By joining, you agree to our <a href="/privacy">Privacy Policy</a>. One launch email, no noise.</p>
    </form>
  )
}
