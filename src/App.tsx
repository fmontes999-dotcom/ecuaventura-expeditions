import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowRight, ArrowUp, Globe, Mail, MapPin, Menu, MessageCircle, X } from 'lucide-react'
import { findDestination, type Lang } from './data/destinations'
import { detectLang, strings } from './i18n'
import { initAnalytics, track, trackPage } from './analytics'
import { Brand, EMAIL, Link, SiteContext, WHATSAPP_DISPLAY, WhatsAppLink } from './shared'
import Home from './Home'
import DestinationPage from './DestinationPage'

const destinationFromPath = (path: string) => {
  const match = path.match(/^\/destinos\/([\w-]+)\/?$/)
  return match ? findDestination(match[1]) : undefined
}

function App() {
  const [lang, setLangState] = useState<Lang>(detectLang)
  const [path, setPath] = useState(() => window.location.pathname)
  const [scrollTarget, setScrollTarget] = useState<{ hash: string } | null>(() => ({ hash: window.location.hash.slice(1) }))
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [selectedTrip, setSelectedTrip] = useState('')

  const t = strings[lang]
  const destination = destinationFromPath(path)

  // Unknown paths fall back to the home page.
  useEffect(() => {
    if (path !== '/' && !destination) {
      window.history.replaceState(null, '', '/')
      setPath('/')
    }
  }, [path, destination])

  const navigate = useCallback((href: string) => {
    const url = new URL(href, window.location.origin)
    if (url.pathname + url.hash !== window.location.pathname + window.location.hash) {
      window.history.pushState(null, '', url.pathname + url.hash)
    }
    setMenuOpen(false)
    setPath(url.pathname)
    setScrollTarget({ hash: url.hash.slice(1) })
  }, [])

  const setLang = useCallback((next: Lang) => {
    try { localStorage.setItem('lang', next) } catch { /* ignore */ }
    setLangState(next)
    track('language_change', { language: next })
  }, [])

  useEffect(() => { initAnalytics() }, [])

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname)
      setScrollTarget({ hash: window.location.hash.slice(1) })
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Scroll to the requested section (or the top) once the new page has rendered.
  useEffect(() => {
    if (!scrollTarget) return
    const el = scrollTarget.hash ? document.getElementById(scrollTarget.hash) : null
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0 })
    setScrollTarget(null)
  }, [scrollTarget, path])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = destination ? `${destination.place[lang]} | Ecuaventura Expeditions` : `Ecuaventura Expeditions | ${t.titleSuffix}`
  }, [lang, destination, t])

  useEffect(() => { trackPage(path, document.title) }, [path])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const site = useMemo(() => ({ lang, t, setLang, navigate, selectedTrip, setSelectedTrip }), [lang, t, setLang, navigate, selectedTrip])

  const navLinks = [
    { href: '/#experiencias', label: t.nav.experiences },
    { href: '/#destinos', label: t.nav.destinations },
    { href: '/#como-funciona', label: t.nav.how },
    { href: '/#nosotros', label: t.nav.agency },
    { href: '/#preguntas', label: t.nav.faq },
  ]
  const otherLang: Lang = lang === 'es' ? 'en' : 'es'

  return (
    <SiteContext.Provider value={site}>
      <a className="skip-link" href="#contenido">{t.skip}</a>

      <header className={`site-header ${scrolled || menuOpen ? 'scrolled' : ''}`}>
        <nav className="nav shell" aria-label="Principal">
          <Brand />
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div id="nav-links" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            <button className="lang-switch" onClick={() => setLang(otherLang)} aria-label={t.switchLang} lang={otherLang}>
              <Globe size={14} /> {t.switchLangShort}
            </button>
            <Link className="nav-cta" href="/#contacto">{t.cta} <ArrowRight size={15} /></Link>
          </div>
        </nav>
      </header>

      <main id="contenido">
        {destination ? <DestinationPage key={destination.slug} destination={destination} /> : <Home />}
      </main>

      <footer>
        <div className="shell footer-inner">
          <div className="footer-col">
            <Brand className="footer-brand" size={18} />
            <span className="footer-tagline">{t.footer.tagline}</span>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {navLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            <Link href="/#contacto">{t.nav.contact}</Link>
          </nav>
          <div className="footer-contact">
            <WhatsAppLink text={t.waInfo} where="footer"><MessageCircle size={15} /> {WHATSAPP_DISPLAY}</WhatsAppLink>
            <a href={`mailto:${EMAIL}`} onClick={() => track('email_click', { location: 'footer' })}><Mail size={15} /> {EMAIL}</a>
            <span><MapPin size={15} /> {t.footer.location}</span>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Ecuaventura Expeditions</span>
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>{t.footer.top} <ArrowUp size={13} /></a>
        </div>
      </footer>

      <WhatsAppLink className={`whatsapp-float ${scrolled ? 'show' : ''}`} text={t.waGreeting} where="floating" aria-label={t.waFloat}>
        <MessageCircle size={26} />
      </WhatsAppLink>
    </SiteContext.Provider>
  )
}

export default App
