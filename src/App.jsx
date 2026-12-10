import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, HandHeart, Leaf, MapPin, Moon, PackageCheck, Sun, Utensils, UsersRound } from 'lucide-react'
import { translations } from './lib/translations.js'
import FoodPrototype from './FoodPrototype.jsx'
import AuthDialog from './AuthDialog.jsx'
import { fetchProfile, isSupabaseConfigured, logoutAccount, supabase } from './lib/supabase.js'
import './App.css'

const stepIcons = [Utensils, HandHeart, UsersRound]
const HeroScene = lazy(() => new Promise((resolve) => {
  const saveData = navigator.connection?.saveData
  const skipScene = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    || window.matchMedia('(max-width: 640px)').matches
    || saveData
  if (skipScene) {
    resolve({ default: () => null })
    return
  }
  const loadScene = () => import('./HeroScene.jsx').then(resolve)
  if ('requestIdleCallback' in window) window.requestIdleCallback(loadScene, { timeout: 2500 })
  else window.setTimeout(loadScene, 900)
}))

function Brand({ footer = false, brandLabel }) {
  return (
    <a className={`brand${footer ? ' brand-footer' : ''}`} href="#home" aria-label={brandLabel}>
      <span className="brand-mark" aria-hidden="true"><Leaf size={19} strokeWidth={2.4} /></span>
      <span>{brandLabel}</span>
    </a>
  )
}

function App() {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem('surplusbridge-language')
    return Object.hasOwn(translations, savedLanguage) ? savedLanguage : 'en'
  })
  const [theme, setTheme] = useState(() => window.localStorage.getItem('surplusbridge-theme') === 'dark' ? 'dark' : 'light')
  const [authState, setAuthState] = useState(() => ({ loading: isSupabaseConfigured, user: null, profile: null }))
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const copy = translations[language]

  useEffect(() => {
    if (!supabase) return undefined
    let active = true

    async function syncSession(session) {
      if (!session) {
        if (active) setAuthState({ loading: false, user: null, profile: null })
        return
      }
      const metadataProfile = session.user.user_metadata || {}
      if (active) setAuthState({ loading: false, user: session.user, profile: metadataProfile })
      try {
        const { profile, error } = await fetchProfile(session.user.id)
        if (error) console.warn('The account profile is not available yet:', error.message)
        if (active && profile) setAuthState({ loading: false, user: session.user, profile })
      } catch (error) {
        console.warn('Could not load the account profile:', error)
      }
    }

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error('Could not restore the Supabase session:', error)
        if (active) setAuthState({ loading: false, user: null, profile: null })
        return
      }
      void syncSession(data.session)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      window.setTimeout(() => { void syncSession(session) }, 0)
    })
    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  function changeLanguage(event) {
    const nextLanguage = event.target.value
    window.localStorage.setItem('surplusbridge-language', nextLanguage)
    setLanguage(nextLanguage)
  }

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    window.localStorage.setItem('surplusbridge-theme', nextTheme)
    setTheme(nextTheme)
  }

  async function signOut() {
    try {
      const { error } = await logoutAccount()
      if (error) throw error
    } catch (error) {
      console.error('Could not sign out:', error)
    }
  }

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.dataset.theme = theme
  }, [language, theme])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return

    const elements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' })

    elements.forEach((element) => {
      element.classList.add('reveal-ready')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="site-shell" id="home" lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <header className="site-header">
        <div className="header-inner">
          <Brand brandLabel={copy.brand} />
          <nav className="main-nav" aria-label={copy.navLabel}>
            <a href="#how-it-works">{copy.nav.how}</a>
            <a href="#our-purpose">{copy.nav.why}</a>
            <a href="#food-directory">{copy.nav.community}</a>
          </nav>
          <a className="header-cta" href="#preview-workspace">{copy.nav.join}<ArrowUpRight size={16} aria-hidden="true" /></a>
          <button className="account-cta" type="button" onClick={authState.user ? signOut : () => setShowAuthDialog(true)} disabled={authState.loading}>
            {authState.loading ? copy.auth.working : authState.user ? copy.auth.signOut : copy.auth.openLabel}
          </button>
          <div className="appearance-controls">
            <label className="sr-only" htmlFor="language-select">{copy.controls.languageLabel}</label>
            <select id="language-select" value={language} onChange={changeLanguage} aria-label={copy.controls.languageLabel}>
              <option value="en">{copy.controls.languages.en}</option>
              <option value="ar">{copy.controls.languages.ar}</option>
              <option value="fr">{copy.controls.languages.fr}</option>
            </select>
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={copy.controls.themeLabel} title={copy.controls.themeLabel}>
              {theme === 'light' ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow"><span className="eyebrow-dot" />{copy.hero.eyebrow}</p>
              <h1 id="hero-title">{copy.hero.title}<span>{copy.hero.titleAccent}</span></h1>
              <p className="hero-description">{copy.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#preview-workspace">{copy.hero.primary}<ArrowUpRight size={18} aria-hidden="true" /></a>
                <a className="button button-secondary" href="#food-directory">{copy.hero.secondary}<ArrowDown size={17} aria-hidden="true" /></a>
              </div>
              <div className="hero-note"><span className="note-icon"><MapPin size={16} aria-hidden="true" /></span>{copy.hero.note}</div>
            </div>

            <div className="hero-art" aria-label={copy.art.label} role="img" data-reveal>
              <Suspense fallback={<div className="hero-scene scene-fallback" />}><HeroScene /></Suspense>
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-sun" />
              <div className="art-card art-donor"><span className="art-icon icon-coral"><Utensils size={20} aria-hidden="true" /></span><span><b>{copy.art.donor}</b><small>{copy.art.donorCaption}</small></span><span className="art-status">{copy.art.ready}</span></div>
              <div className="art-bridge"><span /><span /><span /><span /><span /></div>
              <div className="art-card art-charity"><span className="art-icon icon-green"><HandHeart size={21} aria-hidden="true" /></span><span><b>{copy.art.charity}</b><small>{copy.art.charityCaption}</small></span><PackageCheck className="art-check" size={20} aria-hidden="true" /></div>
              <div className="art-tag">{copy.art.tag}</div>
              <div className="art-ground" />
            </div>
          </div>
          <div className="hero-bottom"><span>{copy.hero.bottom}</span><span className="bottom-line" /></div>
        </section>

        <section className="intro-section" id="our-purpose">
          <div className="section-heading" data-reveal>
            <p className="eyebrow eyebrow-green">{copy.intro.eyebrow}</p>
            <h2>{copy.intro.title}</h2>
          </div>
          <div className="intro-body" data-reveal>
            <p>{copy.intro.body}</p>
            <a className="text-link" href="#how-it-works">{copy.intro.link}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="steps-section" id="how-it-works">
          <div className="steps-heading" data-reveal>
            <div><p className="eyebrow eyebrow-green">{copy.steps.eyebrow}</p><h2>{copy.steps.title}</h2></div>
            <p>{copy.steps.description}</p>
          </div>
          <div className="steps-grid">
            {copy.steps.items.map((step, index) => {
              const Icon = stepIcons[index]
              return <article className="step-card" key={step.title} data-reveal>
                <div className="step-top"><span className="step-number">0{index + 1}</span><span className="step-icon"><Icon size={21} aria-hidden="true" /></span></div>
                <h3>{step.title}</h3><p>{step.description}</p>
              </article>
            })}
          </div>
        </section>

        <section className="community-section" id="community" data-reveal>
          <div className="community-mark"><HandHeart size={25} aria-hidden="true" /></div>
          <div><p className="eyebrow">{copy.community.eyebrow}</p><h2>{copy.community.title}</h2><p>{copy.community.description}</p></div>
          <a className="button button-light" href="#food-directory">{copy.community.action}<ArrowUpRight size={17} aria-hidden="true" /></a>
        </section>

        <FoodPrototype copy={copy} language={language} authState={authState} />

        <section className="involved-section" id="get-involved" data-reveal>
          <div><p className="eyebrow eyebrow-green">{copy.involved.eyebrow}</p><h2>{copy.involved.title}</h2><p>{copy.involved.description}</p></div>
          <div className="involved-actions"><a className="button button-primary" href="#preview-workspace">{copy.involved.donor}<ArrowUpRight size={18} aria-hidden="true" /></a><a className="button button-secondary" href="#food-directory">{copy.involved.charity}<ArrowUpRight size={18} aria-hidden="true" /></a></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main"><Brand footer brandLabel={copy.brand} /><p>{copy.footer.tagline}</p><a href="#home" className="back-top">{copy.footer.top}<ArrowUpRight size={15} aria-hidden="true" /></a></div>
        <div className="footer-bottom"><span>© {copy.brand}</span><span>{copy.footer.note}</span></div>
      </footer>
      {showAuthDialog && <AuthDialog copy={copy} onClose={() => setShowAuthDialog(false)} />}
    </div>
  )
}

export default App
