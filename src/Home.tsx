import { useMemo, useState, type FormEvent } from 'react'
import { ArrowRight, Check, ChevronDown, Compass, Mail, MapPin, MessageCircle, Plus, Route, Sparkles, Star } from 'lucide-react'
import { cardImage, destinations, regionNames, type RegionKey } from './data/destinations'
import { CUSTOM_TRIP, EMAIL, FOUNDED, Link, WHATSAPP_DISPLAY, WhatsAppLink, hideBrokenImage, useReveal, useSite, whatsappLink } from './shared'
import { track } from './analytics'

// `wordmark`: the logo already contains the company name, so it is shown on its own.
type Partner = { name: string; logo?: string; initials?: string; url?: string; wordmark?: boolean; tall?: boolean }
const partners: Partner[] = [
  { name: 'Only Aligners', logo: '/partners/only-aligners.png', url: 'https://only-aligners.onrender.com/' },
  { name: 'JP Solutions', initials: 'JP', url: 'https://jp-solutions.onrender.com/' },
  { name: 'Ximena Casalilla', logo: '/partners/ximena-casalilla.png', wordmark: true, tall: true },
  { name: 'ESPE Innovativa', logo: '/partners/espe-innovativa.png', wordmark: true },
  { name: 'Consorcio SEVIDU', logo: '/partners/consorcio-sevidu.png', wordmark: true },
  { name: 'Great Corporation', logo: '/partners/great-corporation.png', wordmark: true },
]
// Repeat the list so the moving strip is always wider than the screen.
const partnerStrip = Array.from({ length: Math.max(2, Math.ceil(8 / partners.length)) }, () => partners).flat()

function PartnerItem({ partner, hidden }: { partner: Partner; hidden: boolean }) {
  const content = partner.wordmark ? (
    <img className={`partner-wordmark${partner.tall ? ' tall' : ''}`} src={partner.logo} alt={hidden ? '' : partner.name} loading="lazy" />
  ) : (
    <>
      {partner.logo
        ? <img src={partner.logo} alt="" width={64} height={64} loading="lazy" />
        : <span className="partner-initials">{partner.initials}</span>}
      <span className="partner-name">{partner.name}</span>
    </>
  )
  return partner.url
    ? <a className="partner" href={partner.url} target="_blank" rel="noreferrer" aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined} onClick={() => track('partner_click', { partner: partner.name })}>{content}</a>
    : <span className="partner" aria-hidden={hidden || undefined}>{content}</span>
}

const regionKeys = Array.from(new Set(destinations.map((d) => d.region)))
const stepIcons = [MessageCircle, Route, Sparkles]

export default function Home() {
  const { t, lang, selectedTrip, setSelectedTrip, navigate } = useSite()
  const [region, setRegion] = useState<RegionKey | 'all'>('all')
  const [sentLink, setSentLink] = useState<{ whatsapp: string; mail: string } | null>(null)
  useReveal([])

  const years = new Date().getFullYear() - FOUNDED
  const visible = useMemo(() => (region === 'all' ? destinations : destinations.filter((d) => d.region === region)), [region])

  const tripName = (slug: string) => (slug === CUSTOM_TRIP ? t.contact.custom : destinations.find((d) => d.slug === slug)?.place[lang] ?? slug)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const field = (key: string) => String(data.get(key) ?? '').trim()
    const m = t.contact.msg
    const trip = tripName(field('trip'))
    const text = [
      m.hello(field('name')),
      m.interest(trip),
      field('travelers') && m.travelers(field('travelers')),
      field('when') && m.when(field('when')),
      m.email(field('email')),
      field('message') && `\n${field('message')}`,
    ].filter(Boolean).join('\n')
    const links = {
      whatsapp: whatsappLink(text),
      mail: `mailto:${EMAIL}?subject=${encodeURIComponent(m.subject(trip))}&body=${encodeURIComponent(text)}`,
    }
    track('generate_lead', { trip: field('trip') })
    window.open(links.whatsapp, '_blank', 'noopener')
    setSentLink(links)
  }

  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-content shell">
          <p className="eyebrow"><span /> {t.hero.eyebrow}</p>
          <h1>{t.hero.title1}<br /><em>{t.hero.titleEm}</em> {t.hero.title2}</h1>
          <p className="hero-copy">{t.hero.copy}</p>
          <div className="hero-actions">
            <Link className="button button-light" href="/#destinos">{t.hero.explore} <ArrowRight size={17} /></Link>
            <WhatsAppLink className="text-link" text={t.waGreeting} where="hero">{t.hero.whatsapp} <span>↗</span></WhatsAppLink>
          </div>
        </div>
        <div className="hero-footer shell">
          <span><MapPin size={11} /> Quito · Ecuador</span>
          <Link className="scroll-hint" href="/#experiencias"><span className="scroll-line" /> {t.hero.scroll}</Link>
          <span>{t.hero.since} {FOUNDED} <span className="stars" aria-hidden="true">★★★★★</span></span>
        </div>
      </section>

      <section className="intro shell" id="experiencias">
        <div className="section-kicker">01 <span>{t.intro.kicker}</span></div>
        <div className="intro-grid reveal">
          <h2>{t.intro.title1}<br /><span>{t.intro.title2}</span></h2>
          <div>
            <p className="lead">{t.intro.lead}</p>
            <p>{t.intro.body}</p>
            <Link className="arrow-link" href="/#nosotros">{t.intro.link} <ArrowRight size={16} /></Link>
          </div>
        </div>
        <div className="stats reveal">
          <div><strong>{years}</strong><span>{t.intro.stats[0]}</span></div>
          <div><strong>4.9</strong><span><Star size={13} fill="currentColor" /> {t.intro.stats[1]}</span></div>
          <div><strong>1:8</strong><span>{t.intro.stats[2]}</span></div>
          <div><strong>100%</strong><span>{t.intro.stats[3]}</span></div>
        </div>
      </section>

      <section className="destinations" id="destinos">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="section-kicker light">02 <span>{t.dest.kicker}</span></div>
              <h2>{t.dest.title1}<br /><em>{t.dest.titleEm}</em></h2>
            </div>
            <p>{t.dest.count(destinations.length)}</p>
          </div>

          <div className="region-filter" role="group" aria-label={t.dest.filterLabel}>
            {(['all', ...regionKeys] as const).map((r) => (
              <button key={r} className={r === region ? 'active' : ''} aria-pressed={r === region} onClick={() => setRegion(r)}>
                {r === 'all' ? t.dest.all : regionNames[r][lang]}
                <span>{r === 'all' ? destinations.length : destinations.filter((d) => d.region === r).length}</span>
              </button>
            ))}
          </div>

          <div className="destination-grid">
            {visible.map((d) => (
              <article className="destination-card" key={d.slug}>
                <img src={cardImage(d)} alt="" loading="lazy" decoding="async" onError={hideBrokenImage} />
                <div className="card-overlay" />
                <div className="card-content">
                  <span className="card-tag">{regionNames[d.region][lang]}</span>
                  <h3>{d.place[lang]}</h3>
                  <p>{d.detail[lang]}</p>
                  <Link className="card-link" href={`/destinos/${d.slug}`} aria-label={t.dest.viewLabel(d.place[lang])}>
                    {t.dest.view} <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
            <article className="destination-card custom-card">
              <div className="card-content">
                <Compass size={34} strokeWidth={1.3} />
                <h3>{t.dest.otherTitle}</h3>
                <p>{t.dest.otherText}</p>
                <button className="card-link" onClick={() => { setSelectedTrip(CUSTOM_TRIP); setSentLink(null); navigate('/#contacto') }}>
                  {t.dest.otherCta} <ArrowRight size={15} />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="process shell" id="como-funciona">
        <div className="section-kicker">03 <span>{t.steps.kicker}</span></div>
        <h2 className="reveal">{t.steps.title1}<br /><em>{t.steps.titleEm}</em></h2>
        <ol className="steps reveal">
          {t.steps.items.map(({ title, text }, index) => {
            const Icon = stepIcons[index]
            return (
              <li key={index}>
                <span className="step-number">0{index + 1}</span>
                <span className="step-icon"><Icon size={22} strokeWidth={1.6} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="manifesto" id="nosotros">
        <div className="shell manifesto-grid reveal">
          <div className="manifesto-art" aria-hidden="true"><Compass size={82} strokeWidth={1} /><span>0° 13' S<br />78° 30' O</span></div>
          <div>
            <div className="section-kicker">04 <span>{t.promise.kicker}</span></div>
            <h2>{t.promise.title1}<br />{t.promise.title2} <em>{t.promise.titleEm}</em></h2>
            <p>{t.promise.body}</p>
            <ul className="promise-list">
              {t.promise.items.map((item) => <li key={item}><Check size={15} /> {item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="partners" aria-labelledby="partners-title">
        <div className="shell partners-head">
          <div className="section-kicker">{t.partners.kicker}</div>
          <h2 id="partners-title">{t.partners.title}</h2>
        </div>
        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy}>
                {partnerStrip.map((p, i) => <PartnerItem key={`${copy}-${i}`} partner={p} hidden={copy === 1 || i >= partners.length} />)}
              </div>
            ))}
          </div>
        </div>
        <div className="shell partner-qr">
          <a href="https://www.instagram.com/alineadoresonly/" target="_blank" rel="noreferrer" onClick={() => track('partner_click', { partner: 'Only Aligners QR' })}>
            <img src="/partners/only-aligners-qr.png" alt={t.partners.qrAlt} width={160} height={160} loading="lazy" />
          </a>
          <p><strong>Only Aligners</strong>{t.partners.qrText}</p>
        </div>
      </section>

      <section className="faq shell" id="preguntas">
        <div className="faq-head">
          <div className="section-kicker">05 <span>{t.faq.kicker}</span></div>
          <h2>{t.faq.title1}<br /><em>{t.faq.titleEm}</em></h2>
          <p>{t.faq.more}</p>
          <WhatsAppLink className="arrow-link" text={t.waInfo} where="faq">{t.faq.moreCta} <ArrowRight size={16} /></WhatsAppLink>
        </div>
        <div className="faq-list">
          {t.faq.items.map(({ q, a }) => (
            <details key={q} onToggle={(e) => e.currentTarget.open && track('faq_open', { question: q })}>
              <summary>{q}<Plus size={18} /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact shell" id="contacto">
        <div className="contact-copy">
          <div className="section-kicker">06 <span>{t.contact.kicker}</span></div>
          <h2>{t.contact.title1}<br /><em>{t.contact.titleEm}</em></h2>
          <p>{t.contact.body}</p>
          <div className="contact-channels">
            <WhatsAppLink text={t.waGreeting} where="contact">
              <span className="note-icon"><MessageCircle size={16} /></span>
              <span><small>WhatsApp</small><b>{WHATSAPP_DISPLAY}</b></span>
            </WhatsAppLink>
            <a href={`mailto:${EMAIL}`} onClick={() => track('email_click', { location: 'contact' })}>
              <span className="note-icon"><Mail size={16} /></span>
              <span><small>Email</small><b>{EMAIL}</b></span>
            </a>
          </div>
        </div>

        {sentLink ? (
          <div className="success-message" role="status">
            <span><Check size={24} /></span>
            <h3>{t.contact.successTitle}</h3>
            <p>{t.contact.successText}</p>
            <p className="success-links">
              {t.contact.notOpened} <a href={sentLink.whatsapp} target="_blank" rel="noreferrer">{t.contact.openWa}</a> · <a href={sentLink.mail}>{t.contact.sendMail}</a>
            </p>
            <button className="arrow-link" onClick={() => setSentLink(null)}>{t.contact.again} <ArrowRight size={16} /></button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              {t.contact.trip}
              <select name="trip" value={selectedTrip} onChange={(event) => setSelectedTrip(event.target.value)} required>
                <option value="">{t.contact.tripPlaceholder}</option>
                {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.place[lang]}</option>)}
                <option value={CUSTOM_TRIP}>{t.contact.custom}</option>
              </select>
              <ChevronDown size={16} />
            </label>
            <div className="form-row">
              <label>{t.contact.name}<input name="name" type="text" placeholder={t.contact.namePh} autoComplete="name" required /></label>
              <label>{t.contact.email}<input name="email" type="email" placeholder={t.contact.emailPh} autoComplete="email" required /></label>
            </div>
            <div className="form-row">
              <label>{t.contact.travelers}<input name="travelers" type="number" min={1} max={99} placeholder="2" inputMode="numeric" /></label>
              <label>{t.contact.when}<input name="when" type="month" /></label>
            </div>
            <label>{t.contact.message}<textarea name="message" placeholder={t.contact.messagePh} rows={3} /></label>
            <button className="button button-dark" type="submit">{t.contact.submit} <ArrowRight size={17} /></button>
          </form>
        )}
      </section>
    </>
  )
}
