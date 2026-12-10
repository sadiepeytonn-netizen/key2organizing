import { useState } from 'react'
import { business } from '../data/business.js'
import { Icon } from './ui.jsx'

// DEMO MODE: nothing is sent yet. Before launch, set FORM_ENDPOINT (e.g. FormSubmit to
// Vicki's email, or the ReviewSend lead endpoint) once she approves where leads should go.
const FORM_ENDPOINT = ''

// Same choices as the form on her current Contact page.
const areasToOrganize = ['Full Home Organizing', 'Kitchen', 'Pantry', 'Master Bedroom', 'Child’s Bedroom', 'Spare Bedroom', 'Arts/Crafts Room', 'Home Office', 'Closet', 'Unpacking & Setup', 'Other']

export default function ContactForm({ compact = false, source = 'Contact page' }) {
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    if (fd.get('_honey')) return
    setStatus('sending')
    const data = Object.fromEntries(fd.entries())
    data.areas = fd.getAll('areas').join(', ')
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, _subject: `New consultation request (${source})`, 'Lead source': source }),
        })
        if (!res.ok) throw new Error('send failed')
      } else {
        await new Promise(r => setTimeout(r, 500))
      }
      setStatus('sent'); form.reset()
      try { sessionStorage.setItem('k2o_lead', '1') } catch {}
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon"><Icon name="check" /></span>
        <h3>Thank you!</h3>
        <p>Vicki will call you soon for your free phone consultation. Want to talk now? Call <a href={business.phoneHref}>{business.phone}</a>.</p>
        {!FORM_ENDPOINT && <p className="form__note">Preview site: this form doesn’t send messages yet.</p>}
      </div>
    )
  }

  return (
    <form className={`form ${compact ? 'form--compact' : ''}`} onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form__row">
        <label>First name<input name="first_name" required autoComplete="given-name" /></label>
        {!compact && <label>Last name<input name="last_name" autoComplete="family-name" /></label>}
        {compact && <label>Phone<input name="phone" type="tel" required autoComplete="tel" placeholder="(970) 555-0123" /></label>}
      </div>
      {!compact && (
        <div className="form__row">
          <label>Phone<input name="phone" type="tel" required autoComplete="tel" placeholder="(970) 555-0123" /></label>
          <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@email.com" /></label>
        </div>
      )}
      {!compact && (
        <fieldset className="chips">
          <legend>Which areas would you like organized?</legend>
          {areasToOrganize.map(a => (
            <label key={a} className="chip"><input type="checkbox" name="areas" value={a} /><span>{a}</span></label>
          ))}
        </fieldset>
      )}
      {!compact && (
        <label>Anything you’d like Vicki to know before your call?
          <textarea name="message" rows="4" placeholder="Tell us about your space, your goals or your move date." />
        </label>
      )}
      <button className="btn btn--purple btn--block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request My Free Consultation'}
      </button>
      {status === 'error' && <p className="form__error" role="alert">Something went wrong. Please call or text {business.phone} instead.</p>}
      <p className="form__note">Prefer to talk? Call or text <a href={business.phoneHref}>{business.phone}</a></p>
    </form>
  )
}
