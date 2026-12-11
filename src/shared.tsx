import { createContext, useContext, useEffect, type AnchorHTMLAttributes, type MouseEvent, type ReactNode, type SyntheticEvent } from 'react'
import { Plane } from 'lucide-react'
import type { Lang } from './data/destinations'
import type { Strings } from './i18n'
import { track } from './analytics'

export const WHATSAPP_NUMBER = '593963597489'
export const WHATSAPP_DISPLAY = '+593 96 359 7489'
export const EMAIL = 'ecuaventuraexpeditions@gmail.com'
export const FOUNDED = 2012
export const CUSTOM_TRIP = 'custom'

export const whatsappLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

type Site = {
  lang: Lang
  t: Strings
  setLang: (lang: Lang) => void
  navigate: (href: string) => void
  selectedTrip: string
  setSelectedTrip: (slug: string) => void
}

export const SiteContext = createContext<Site | null>(null)

export function useSite() {
  const site = useContext(SiteContext)
  if (!site) throw new Error('useSite must be used inside SiteContext')
  return site
}

/** Internal link that navigates without reloading the page. */
export function Link({ href, onClick, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate } = useSite()
  const handle = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handle} {...rest}>{children}</a>
}

export function WhatsAppLink({ text, where, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { text: string; where: string; children: ReactNode }) {
  return (
    <a href={whatsappLink(text)} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_click', { location: where })} {...rest}>
      {children}
    </a>
  )
}

export function Brand({ className = '', size = 20 }: { className?: string; size?: number }) {
  const { t } = useSite()
  return (
    <Link className={`brand ${className}`} href="/#inicio" aria-label={t.brandHome}>
      <span className="brand-mark"><Plane size={size} strokeWidth={2.5} /></span>
      <span><b>ECUAVENTURA</b><small>EXPEDITIONS</small></span>
    </Link>
  )
}

export const hideBrokenImage = (event: SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.style.visibility = 'hidden'
}

/** Fades in elements with the `reveal` class as they scroll into view. */
export function useReveal(deps: unknown[]) {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal:not(.visible)')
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
