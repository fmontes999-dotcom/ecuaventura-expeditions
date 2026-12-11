// Google Analytics 4. Set VITE_GA_ID (e.g. G-XXXXXXXXXX) in the hosting
// environment to enable it; without it nothing is loaded or tracked.
const GA_ID = import.meta.env.VITE_GA_ID

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag }
}

export function initAnalytics() {
  if (!GA_ID || window.gtag) return
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(script)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { send_page_view: false })
}

export function trackPage(path: string, title: string) {
  window.gtag?.('event', 'page_view', { page_path: path, page_title: title, page_location: window.location.href })
}

export function track(event: string, params: Record<string, string | number> = {}) {
  window.gtag?.('event', event, params)
}
