import { useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { isSupabaseConfigured, loginAccount, registerAccount } from './lib/supabase.js'

function AuthDialog({ copy, onClose }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('donor')
  const [orgName, setOrgName] = useState('')
  const [location, setLocation] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const text = copy.auth

  async function submit(event) {
    event.preventDefault()
    setMessage('')
    setError('')
    setIsSubmitting(true)
    try {
      const result = mode === 'signup'
        ? await registerAccount({ email, password, role, orgName, location })
        : await loginAccount({ email, password })
      if (result.error) throw result.error
      if (mode === 'signup' && !result.data.session) setMessage(text.confirmEmail)
      else onClose()
    } catch (requestError) {
      console.error('Supabase authentication failed:', requestError)
      const knownMessage = requestError.message?.toLowerCase().includes('invalid login credentials')
        ? text.invalidCredentials
        : requestError.message?.toLowerCase().includes('already registered')
          ? text.emailAlreadyUsed
          : text.genericError
      setError(knownMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="form-backdrop auth-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="offer-dialog auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-dialog-title">
        <div className="dialog-heading"><div><p className="eyebrow eyebrow-green">{copy.brand}</p><h2 id="auth-dialog-title">{mode === 'login' ? text.loginTitle : text.signupTitle}</h2></div><button className="icon-button" type="button" onClick={onClose} aria-label={text.close}><X size={19} aria-hidden="true" /></button></div>
        <div className="auth-tabs" role="tablist" aria-label={text.authMode}>
          <button className={mode === 'login' ? 'active' : ''} type="button" role="tab" aria-selected={mode === 'login'} onClick={() => { setMode('login'); setError(''); setMessage('') }}>{text.login}</button>
          <button className={mode === 'signup' ? 'active' : ''} type="button" role="tab" aria-selected={mode === 'signup'} onClick={() => { setMode('signup'); setError(''); setMessage('') }}>{text.signup}</button>
        </div>
        {!isSupabaseConfigured && <p className="auth-notice">{text.notConfigured}</p>}
        {message && <p className="auth-success" role="status">{message}</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <form className="offer-form auth-form" onSubmit={submit}>
          {mode === 'signup' && <>
            <label className="form-field form-field-wide">{text.role}<select value={role} onChange={(event) => setRole(event.target.value)}><option value="donor">{text.donor}</option><option value="charity">{text.charity}</option></select></label>
            <label className="form-field form-field-wide">{text.orgName}<input value={orgName} onChange={(event) => setOrgName(event.target.value)} required maxLength="120" autoComplete="organization" /></label>
            <label className="form-field form-field-wide">{text.location}<input value={location} onChange={(event) => setLocation(event.target.value)} required maxLength="160" autoComplete="address-level2" /></label>
          </>}
          <label className="form-field form-field-wide">{text.email}<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" /></label>
          <label className="form-field form-field-wide">{text.password}<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength="6" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
          <button className="button button-primary form-field-wide auth-submit" type="submit" disabled={isSubmitting || !isSupabaseConfigured}>{isSubmitting ? text.working : mode === 'login' ? text.login : text.createAccount}<ArrowUpRight size={17} aria-hidden="true" /></button>
        </form>
      </section>
    </div>
  )
}

export default AuthDialog
