import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, ChevronDown, Compass, Menu, Plane, Send, Star, X } from 'lucide-react'

const destinations = [
  { place: 'Panamá', detail: 'Canal y caribe', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85', tag: 'Centroamérica' },
  { place: 'Colombia', detail: 'Color y montaña', image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1200&q=85', tag: 'Sudamérica' },
  { place: 'República Dominicana', detail: 'Caribe auténtico', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85', tag: 'Caribe' },
  { place: 'Aruba', detail: 'Isla de sol', image: 'https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1200&q=85', tag: 'Caribe' },
  { place: 'Curacao', detail: 'Mar turquesa', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85', tag: 'Caribe' },
  { place: 'Jamaica', detail: 'Ritmo y naturaleza', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85', tag: 'Caribe' },
  { place: 'Turquía', detail: 'Entre dos mundos', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=85', tag: 'Mediterráneo' },
  { place: 'Argentina', detail: 'Paisajes infinitos', image: 'https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=1200&q=85', tag: 'Sudamérica' },
  { place: 'Brasil', detail: 'Energía tropical', image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=85', tag: 'Sudamérica' },
  { place: 'Perú', detail: 'Historia viva', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=85', tag: 'Sudamérica' },
  { place: 'Chile', detail: 'Desierto y glaciares', image: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=85', tag: 'Sudamérica' },
  { place: 'México', detail: 'Cultura y sabor', image: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=1200&q=85', tag: 'Norteamérica' },
  { place: 'EEUU', detail: 'Ciudades y naturaleza', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=85', tag: 'Norteamérica' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedTrip, setSelectedTrip] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <main>
      <section className="hero" id="inicio">
        <nav className="nav shell">
          <a className="brand" href="#inicio" aria-label="Ecuaventura Expeditions inicio">
            <span className="brand-mark"><Plane size={20} strokeWidth={2.5} /></span>
            <span><b>ECUAVENTURA</b><small>EXPEDITIONS</small></span>
          </a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#experiencias" onClick={() => setMenuOpen(false)}>Experiencias</a>
            <a href="#destinos" onClick={() => setMenuOpen(false)}>Destinos</a>
            <a href="#nosotros" onClick={() => setMenuOpen(false)}>La agencia</a>
            <a className="nav-cta" href="#contacto" onClick={() => setMenuOpen(false)}>Diseña tu viaje <ArrowRight size={15} /></a>
          </div>
        </nav>
        <div className="hero-content shell">
          <p className="eyebrow"><span /> Viajes con alma ecuatoriana</p>
          <h1>El mundo se ve<br /><em>distinto</em> desde aquí.</h1>
          <p className="hero-copy">Expediciones íntimas para descubrir el mundo con los cinco sentidos. Tú pones la curiosidad, nosotros el camino.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#destinos">Explorar destinos <ArrowRight size={17} /></a>
            <a className="text-link" href="#contacto">Cuéntanos tu idea <span>↗</span></a>
          </div>
        </div>
        <div className="hero-footer shell">
          <span>Quito · Ecuador</span>
          <span className="scroll-hint"><span className="scroll-line" /> Desliza para explorar</span>
          <span>Desde 2012 <span className="stars">★★★★★</span></span>
        </div>
      </section>

      <section className="intro shell" id="experiencias">
        <div className="section-kicker">01 <span>Una forma distinta de viajar</span></div>
        <div className="intro-grid">
          <h2>Pequeños grupos.<br /><span>Grandes historias.</span></h2>
          <div>
            <p className="lead">No coleccionamos destinos. Coleccionamos momentos que se quedan contigo.</p>
            <p>Diseñamos expediciones con tiempo para mirar, conversar y dejarse sorprender. Guías locales, rutas conscientes y una atención que empieza mucho antes de despegar.</p>
            <a className="arrow-link" href="#nosotros">Conoce nuestra manera de viajar <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="stats">
          <div><strong>12</strong><span>años creando rutas</span></div>
          <div><strong>4.9</strong><span><Star size={13} fill="currentColor" /> satisfacción viajera</span></div>
          <div><strong>1:8</strong><span>guía por viajero</span></div>
          <div><strong>100%</strong><span>experiencias locales</span></div>
        </div>
      </section>

      <section className="destinations" id="destinos">
        <div className="shell">
          <div className="section-head">
            <div><div className="section-kicker light">02 <span>Elige tu horizonte</span></div><h2>El mundo está<br /><em>esperándote.</em></h2></div>
            <p>13 destinos. Cientos de maneras de sentirlos.</p>
          </div>
          <div className="destination-grid">
            {destinations.map((destination, index) => (
              <article className={`destination-card card-${index + 1}`} key={destination.place}>
                <img src={destination.image} alt={destination.place} />
                <div className="card-overlay" />
                <div className="card-content"><span className="card-tag">{destination.tag}</span><h3>{destination.place}</h3><p>{destination.detail}</p><button onClick={() => { setSelectedTrip(destination.place); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }) }}>Descubrir <ArrowRight size={15} /></button></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="manifesto" id="nosotros">
        <div className="shell manifesto-grid">
          <div className="manifesto-art"><Compass size={82} strokeWidth={1} /><span>0° 13' S<br />78° 30' O</span></div>
          <div><div className="section-kicker">03 <span>Nuestra promesa</span></div><h2>Viajar bien<br />es <em>sentir más.</em></h2><p>Creemos en viajar despacio, elegir lo auténtico y dejar cada lugar un poco mejor de como lo encontramos.</p><div className="promise-list"><span><Check size={15} /> Itinerarios a tu medida</span><span><Check size={15} /> Anfitriones que conocen el territorio</span><span><Check size={15} /> Viajes responsables de principio a fin</span></div></div>
        </div>
      </section>

      <section className="contact shell" id="contacto">
        <div className="contact-copy"><div className="section-kicker">04 <span>Tu próxima historia</span></div><h2>Cuéntanos<br /><em>qué imaginas.</em></h2><p>Un viaje empieza con una conversación. Déjanos tus datos y un asesor de Ecuaventura te contactará en menos de 24 horas.</p><div className="contact-note"><span className="note-icon"><Send size={15} /></span><span>Escríbenos por WhatsApp<br /><a href="https://wa.me/593963597489?text=Hola%20Ecuaventura%2C%20quiero%20dise%C3%B1ar%20un%20viaje." target="_blank" rel="noreferrer"><b>+593 96 359 7489</b></a><br /><a href="mailto:ecuaventuraexpeditions@gmail.com"><b>ecuaventuraexpeditions@gmail.com</b></a></span></div></div>
        {sent ? <div className="success-message"><span><Check size={24} /></span><h3>¡Recibimos tu idea!</h3><p>Nos pondremos en contacto contigo muy pronto para empezar a diseñar tu expedición.</p><button className="arrow-link" onClick={() => setSent(false)}>Enviar otra consulta <ArrowRight size={16} /></button></div> : <form className="contact-form" onSubmit={handleSubmit}><label>Me interesa explorar <select value={selectedTrip} onChange={(event) => setSelectedTrip(event.target.value)} required><option value="">Selecciona una región</option><option value="Galápagos">Galápagos</option><option value="Amazonía">Amazonía</option><option value="Andes">Andes</option><option value="A medida">Una ruta a medida</option></select><ChevronDown size={16} /></label><div className="form-row"><label>Tu nombre<input type="text" placeholder="Nombre y apellido" required /></label><label>Tu email<input type="email" placeholder="correo@ejemplo.com" required /></label></div><label>Cuéntanos un poco más<textarea placeholder="¿Cuándo te gustaría viajar? ¿Con quién?" rows={3} /></label><button className="button button-dark" type="submit">Empezar la conversación <ArrowRight size={17} /></button></form>}
      </section>

      <footer><div className="shell footer-inner"><a className="brand footer-brand" href="#inicio"><span className="brand-mark"><Plane size={18} strokeWidth={2.5} /></span><span><b>ECUAVENTURA</b><small>EXPEDITIONS</small></span></a><span>Viajes que se sienten para siempre.</span><div className="footer-social"><a href="https://wa.me/593963597489?text=Hola%20Ecuaventura%2C%20quiero%20informaci%C3%B3n%20sobre%20sus%20expediciones." target="_blank" rel="noreferrer" aria-label="WhatsApp"><Compass size={18} /></a><a href="#contacto" aria-label="Contacto"><Send size={17} /></a></div></div></footer>
    </main>
  )
}

export default App
