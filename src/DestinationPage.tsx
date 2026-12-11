import { ArrowLeft, ArrowRight, CalendarDays, Check, MapPin, MessageCircle } from 'lucide-react'
import { cardImage, destinations, heroImage, regionNames, type Destination } from './data/destinations'
import { Link, WhatsAppLink, hideBrokenImage, useReveal, useSite } from './shared'

export default function DestinationPage({ destination: d }: { destination: Destination }) {
  const { t, lang, setSelectedTrip, navigate } = useSite()
  useReveal([d.slug])
  const place = d.place[lang]
  const related = [
    ...destinations.filter((o) => o.region === d.region && o.slug !== d.slug),
    ...destinations.filter((o) => o.region !== d.region),
  ].slice(0, 3)

  const requestTrip = () => {
    setSelectedTrip(d.slug)
    navigate('/#contacto')
  }

  return (
    <>
      <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,36,59,.9) 0%, rgba(8,36,59,.55) 55%, rgba(8,36,59,.2) 100%), url('${heroImage(d)}')` }}>
        <div className="shell page-hero-content">
          <Link className="back-link" href="/#destinos"><ArrowLeft size={15} /> {t.page.back}</Link>
          <p className="eyebrow"><span /> {regionNames[d.region][lang]}</p>
          <h1>{place}</h1>
          <p className="hero-copy">{d.intro[lang]}</p>
          <div className="hero-actions">
            <button className="button button-light" onClick={requestTrip}>{t.page.ctaButton} <ArrowRight size={17} /></button>
            <WhatsAppLink className="text-link" text={t.page.waTrip(place)} where={`destination_${d.slug}`}>{t.hero.whatsapp} <span>↗</span></WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="shell page-body">
        <div className="page-main">
          <div className="best-time reveal">
            <span className="step-icon"><CalendarDays size={20} strokeWidth={1.6} /></span>
            <div><small>{t.page.bestTime}</small><b>{d.bestTime[lang]}</b></div>
          </div>

          <h2 className="page-subtitle">{t.page.highlights}</h2>
          <ul className="highlights reveal">
            {d.highlights[lang].map((h) => <li key={h}><MapPin size={16} /> {h}</li>)}
          </ul>

          <h2 className="page-subtitle">{t.page.itinerary}</h2>
          <p className="itinerary-note">{t.page.itineraryNote}</p>
          <ol className="itinerary reveal">
            {d.itinerary[lang].map((step, i) => (
              <li key={step}><span>{t.page.day} {i + 1}</span><p>{step}</p></li>
            ))}
          </ol>
        </div>

        <aside className="page-aside">
          <div className="aside-card">
            <h3>{t.page.includesTitle}</h3>
            <ul>
              {t.page.includes.map((item) => <li key={item}><Check size={15} /> {item}</li>)}
            </ul>
            <hr />
            <h3>{t.page.ctaTitle(place)}</h3>
            <p>{t.page.ctaText}</p>
            <button className="button button-dark" onClick={requestTrip}>{t.page.ctaButton} <ArrowRight size={17} /></button>
            <WhatsAppLink className="aside-wa" text={t.page.waTrip(place)} where={`destination_aside_${d.slug}`}>
              <MessageCircle size={16} /> WhatsApp
            </WhatsAppLink>
          </div>
        </aside>
      </section>

      <section className="related">
        <div className="shell">
          <h2 className="page-subtitle light">{t.page.more}</h2>
          <div className="destination-grid related-grid">
            {related.map((o) => (
              <article className="destination-card" key={o.slug}>
                <img src={cardImage(o)} alt="" loading="lazy" decoding="async" onError={hideBrokenImage} />
                <div className="card-overlay" />
                <div className="card-content">
                  <span className="card-tag">{regionNames[o.region][lang]}</span>
                  <h3>{o.place[lang]}</h3>
                  <p>{o.detail[lang]}</p>
                  <Link className="card-link" href={`/destinos/${o.slug}`} aria-label={t.dest.viewLabel(o.place[lang])}>
                    {t.dest.view} <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
