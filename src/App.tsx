import { useEffect, useMemo, useState, type FormEvent, type SyntheticEvent } from 'react'
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Compass,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Plane,
  Route,
  Sparkles,
  Star,
  X,
} from 'lucide-react'

const WHATSAPP_NUMBER = '593963597489'
const WHATSAPP_DISPLAY = '+593 96 359 7489'
const EMAIL = 'ecuaventuraexpeditions@gmail.com'
const FOUNDED = 2012
const CUSTOM_TRIP = 'Una ruta a medida'

const whatsappLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

type Destination = { place: string; detail: string; image: string; tag: string }

const destinations: Destination[] = [
  { place: 'Panamá', detail: 'Canal y caribe', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80', tag: 'Centroamérica' },
  { place: 'Colombia', detail: 'Color y montaña', image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=900&q=80', tag: 'Sudamérica' },
  { place: 'República Dominicana', detail: 'Caribe auténtico', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', tag: 'Caribe' },
  { place: 'Aruba', detail: 'Isla de sol', image: 'https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=900&q=80', tag: 'Caribe' },
  { place: 'Curazao', detail: 'Mar turquesa', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80', tag: 'Caribe' },
  { place: 'Jamaica', detail: 'Ritmo y naturaleza', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80', tag: 'Caribe' },
  { place: 'Turquía', detail: 'Entre dos mundos', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80', tag: 'Mediterráneo' },
  { place: 'Argentina', detail: 'Paisajes infinitos', image: 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=900&q=80', tag: 'Sudamérica' },
  { place: 'Brasil', detail: 'Energía tropical', image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=900&q=80', tag: 'Sudamérica' },
  { place: 'Perú', detail: 'Historia viva', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=900&q=80', tag: 'Sudamérica' },
  { place: 'Chile', detail: 'Desierto y glaciares', image: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=80', tag: 'Sudamérica' },
  { place: 'México', detail: 'Cultura y sabor', image: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=900&q=80', tag: 'Norteamérica' },
  { place: 'Estados Unidos', detail: 'Ciudades y naturaleza', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=80', tag: 'Norteamérica' },
]

const regions = ['Todos', ...Array.from(new Set(destinations.map((d) => d.tag)))]

const steps = [
  { icon: MessageCircle, title: 'Conversamos', text: 'Nos cuentas qué imaginas: fechas, presupuesto, con quién viajas y qué te emociona.' },
  { icon: Route, title: 'Diseñamos tu ruta', text: 'Te enviamos una propuesta a tu medida con vuelos, alojamiento y experiencias locales.' },
  { icon: Sparkles, title: 'Tú solo viajas', text: 'Nos encargamos de los detalles y te acompañamos antes, durante y después del viaje.' },
]

const navLinks = [
  { href: '#experiencias', label: 'Experiencias' },
  { href: '#destinos', label: 'Destinos' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#nosotros', label: 'La agencia' },
]

const hideBrokenImage = (event: SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.style.visibility = 'hidden'
}

function Brand({ className = '', size = 20 }: { className?: string; size?: number }) {
  return (
    <a className={`brand ${className}`} href="#inicio" aria-label="Ecuaventura Expeditions, ir al inicio">
      <span className="brand-mark"><Plane size={size} strokeWidth={2.5} /></span>
      <span><b>ECUAVENTURA</b><small>EXPEDITIONS</small></span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [region, setRegion] = useState('Todos')
  const [selectedTrip, setSelectedTrip] = useState('')
  const [sentLink, setSentLink] = useState<{ whatsapp: string; mail: string } | null>(null)

  const years = new Date().getFullYear() - FOUNDED
  const visibleDestinations = useMemo(
    () => (region === 'Todos' ? destinations : destinations.filter((d) => d.tag === region)),
    [region],
  )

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

  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.12 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const chooseDestination = (place: string) => {
    setSelectedTrip(place)
    setSentLink(null)
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const field = (key: string) => String(data.get(key) ?? '').trim()
    const lines = [
      `Hola Ecuaventura, soy ${field('name')}.`,
      `Me interesa: ${field('trip')}.`,
      field('travelers') && `Viajeros: ${field('travelers')}.`,
      field('when') && `Fecha aproximada: ${field('when')}.`,
      `Mi email: ${field('email')}.`,
      field('message') && `\n${field('message')}`,
    ].filter(Boolean)
    const text = lines.join('\n')
    const links = {
      whatsapp: whatsappLink(text),
      mail: `mailto:${EMAIL}?subject=${encodeURIComponent(`Quiero viajar a ${field('trip')}`)}&body=${encodeURIComponent(text)}`,
    }
    window.open(links.whatsapp, '_blank', 'noopener')
    setSentLink(links)
  }

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>

      <header className={`site-header ${scrolled || menuOpen ? 'scrolled' : ''}`}>
        <nav className="nav shell" aria-label="Principal">
          <Brand />
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div id="nav-links" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
            ))}
            <a className="nav-cta" href="#contacto" onClick={() => setMenuOpen(false)}>Diseña tu viaje <ArrowRight size={15} /></a>
          </div>
        </nav>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-content shell">
            <p className="eyebrow"><span /> Viajes con alma ecuatoriana</p>
            <h1>El mundo se ve<br /><em>distinto</em> desde aquí.</h1>
            <p className="hero-copy">Expediciones íntimas para descubrir el mundo con los cinco sentidos. Tú pones la curiosidad, nosotros el camino.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#destinos">Explorar destinos <ArrowRight size={17} /></a>
              <a className="text-link" href={whatsappLink('Hola Ecuaventura, quiero diseñar un viaje.')} target="_blank" rel="noreferrer">
                Escríbenos por WhatsApp <span>↗</span>
              </a>
            </div>
          </div>
          <div className="hero-footer shell">
            <span><MapPin size={11} /> Quito · Ecuador</span>
            <a className="scroll-hint" href="#experiencias"><span className="scroll-line" /> Desliza para explorar</a>
            <span>Desde {FOUNDED} <span className="stars" aria-hidden="true">★★★★★</span></span>
          </div>
        </section>

        <section className="intro shell" id="experiencias">
          <div className="section-kicker">01 <span>Una forma distinta de viajar</span></div>
          <div className="intro-grid reveal">
            <h2>Pequeños grupos.<br /><span>Grandes historias.</span></h2>
            <div>
              <p className="lead">No coleccionamos destinos. Coleccionamos momentos que se quedan contigo.</p>
              <p>Diseñamos expediciones con tiempo para mirar, conversar y dejarse sorprender. Guías locales, rutas conscientes y una atención que empieza mucho antes de despegar.</p>
              <a className="arrow-link" href="#nosotros">Conoce nuestra manera de viajar <ArrowRight size={16} /></a>
            </div>
          </div>
          <div className="stats reveal">
            <div><strong>{years}</strong><span>años creando rutas</span></div>
            <div><strong>4.9</strong><span><Star size={13} fill="currentColor" /> satisfacción viajera</span></div>
            <div><strong>1:8</strong><span>un guía por cada 8 viajeros</span></div>
            <div><strong>100%</strong><span>experiencias locales</span></div>
          </div>
        </section>

        <section className="destinations" id="destinos">
          <div className="shell">
            <div className="section-head">
              <div>
                <div className="section-kicker light">02 <span>Elige tu horizonte</span></div>
                <h2>El mundo está<br /><em>esperándote.</em></h2>
              </div>
              <p>{destinations.length} destinos. Cientos de maneras de sentirlos.</p>
            </div>

            <div className="region-filter" role="group" aria-label="Filtrar destinos por región">
              {regions.map((r) => (
                <button key={r} className={r === region ? 'active' : ''} aria-pressed={r === region} onClick={() => setRegion(r)}>
                  {r}
                  <span>{r === 'Todos' ? destinations.length : destinations.filter((d) => d.tag === r).length}</span>
                </button>
              ))}
            </div>

            <div className="destination-grid">
              {visibleDestinations.map((destination) => (
                <article className="destination-card" key={destination.place}>
                  <img src={destination.image} alt={`Paisaje de ${destination.place}`} loading="lazy" decoding="async" onError={hideBrokenImage} />
                  <div className="card-overlay" />
                  <div className="card-content">
                    <span className="card-tag">{destination.tag}</span>
                    <h3>{destination.place}</h3>
                    <p>{destination.detail}</p>
                    <button onClick={() => chooseDestination(destination.place)} aria-label={`Quiero viajar a ${destination.place}`}>
                      Quiero ir <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
              <article className="destination-card custom-card">
                <div className="card-content">
                  <Compass size={34} strokeWidth={1.3} />
                  <h3>¿Otro destino?</h3>
                  <p>Si lo imaginas, lo diseñamos. Cuéntanos a dónde quieres ir.</p>
                  <button onClick={() => chooseDestination(CUSTOM_TRIP)}>Ruta a medida <ArrowRight size={15} /></button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="process shell" id="como-funciona">
          <div className="section-kicker">03 <span>Cómo funciona</span></div>
          <h2 className="reveal">Tu viaje, en<br /><em>tres pasos.</em></h2>
          <ol className="steps reveal">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <span className="step-number">0{index + 1}</span>
                <span className="step-icon"><Icon size={22} strokeWidth={1.6} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="manifesto" id="nosotros">
          <div className="shell manifesto-grid reveal">
            <div className="manifesto-art" aria-hidden="true"><Compass size={82} strokeWidth={1} /><span>0° 13' S<br />78° 30' O</span></div>
            <div>
              <div className="section-kicker">04 <span>Nuestra promesa</span></div>
              <h2>Viajar bien<br />es <em>sentir más.</em></h2>
              <p>Creemos en viajar despacio, elegir lo auténtico y dejar cada lugar un poco mejor de como lo encontramos.</p>
              <ul className="promise-list">
                <li><Check size={15} /> Itinerarios a tu medida</li>
                <li><Check size={15} /> Anfitriones que conocen el territorio</li>
                <li><Check size={15} /> Viajes responsables de principio a fin</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="contact shell" id="contacto">
          <div className="contact-copy">
            <div className="section-kicker">05 <span>Tu próxima historia</span></div>
            <h2>Cuéntanos<br /><em>qué imaginas.</em></h2>
            <p>Un viaje empieza con una conversación. Completa el formulario y se abrirá WhatsApp con tu mensaje listo para enviar. Un asesor de Ecuaventura te responderá en menos de 24 horas.</p>
            <div className="contact-channels">
              <a href={whatsappLink('Hola Ecuaventura, quiero diseñar un viaje.')} target="_blank" rel="noreferrer">
                <span className="note-icon"><MessageCircle size={16} /></span>
                <span><small>WhatsApp</small><b>{WHATSAPP_DISPLAY}</b></span>
              </a>
              <a href={`mailto:${EMAIL}`}>
                <span className="note-icon"><Mail size={16} /></span>
                <span><small>Email</small><b>{EMAIL}</b></span>
              </a>
            </div>
          </div>

          {sentLink ? (
            <div className="success-message" role="status">
              <span><Check size={24} /></span>
              <h3>¡Tu mensaje está listo!</h3>
              <p>Abrimos WhatsApp con tu consulta. Solo pulsa enviar y empezamos a diseñar tu expedición.</p>
              <p className="success-links">
                ¿No se abrió? <a href={sentLink.whatsapp} target="_blank" rel="noreferrer">Abrir WhatsApp</a> · <a href={sentLink.mail}>Enviar por email</a>
              </p>
              <button className="arrow-link" onClick={() => setSentLink(null)}>Enviar otra consulta <ArrowRight size={16} /></button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Me interesa explorar
                <select name="trip" value={selectedTrip} onChange={(event) => setSelectedTrip(event.target.value)} required>
                  <option value="">Selecciona un destino</option>
                  {destinations.map((d) => <option key={d.place} value={d.place}>{d.place}</option>)}
                  <option value={CUSTOM_TRIP}>{CUSTOM_TRIP}</option>
                </select>
                <ChevronDown size={16} />
              </label>
              <div className="form-row">
                <label>Tu nombre<input name="name" type="text" placeholder="Nombre y apellido" autoComplete="name" required /></label>
                <label>Tu email<input name="email" type="email" placeholder="correo@ejemplo.com" autoComplete="email" required /></label>
              </div>
              <div className="form-row">
                <label>Viajeros<input name="travelers" type="number" min={1} max={99} placeholder="2" inputMode="numeric" /></label>
                <label>¿Cuándo?<input name="when" type="month" /></label>
              </div>
              <label>Cuéntanos un poco más<textarea name="message" placeholder="¿Qué te gustaría vivir? ¿Algún presupuesto en mente?" rows={3} /></label>
              <button className="button button-dark" type="submit">Enviar por WhatsApp <ArrowRight size={17} /></button>
            </form>
          )}
        </section>
      </main>

      <footer>
        <div className="shell footer-inner">
          <div className="footer-col">
            <Brand className="footer-brand" size={18} />
            <span className="footer-tagline">Viajes que se sienten para siempre.</span>
          </div>
          <nav className="footer-links" aria-label="Pie de página">
            {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href="#contacto">Contacto</a>
          </nav>
          <div className="footer-contact">
            <a href={whatsappLink('Hola Ecuaventura, quiero información sobre sus expediciones.')} target="_blank" rel="noreferrer"><MessageCircle size={15} /> {WHATSAPP_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}><Mail size={15} /> {EMAIL}</a>
            <span><MapPin size={15} /> Quito, Ecuador</span>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Ecuaventura Expeditions</span>
          <a href="#inicio">Volver arriba <ArrowUp size={13} /></a>
        </div>
      </footer>

      <a
        className={`whatsapp-float ${scrolled ? 'show' : ''}`}
        href={whatsappLink('Hola Ecuaventura, quiero diseñar un viaje.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Escríbenos por WhatsApp"
      >
        <MessageCircle size={26} />
      </a>
    </>
  )
}

export default App
