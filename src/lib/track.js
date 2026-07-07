// Rastreio de conversão sem dependência: dispara para qualquer ferramenta que
// já esteja carregada (Plausible, GA4/gtag ou GTM/dataLayer). Se nenhuma existir,
// é no-op — nada quebra. Para ativar, basta colar o script da ferramenta no index.html.
export function track(evento, params = {}) {
  if (typeof window === 'undefined') return
  try {
    if (window.plausible) window.plausible(evento, { props: params })
    if (window.gtag) window.gtag('event', evento, params)
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: evento, ...params })
  } catch {
    /* rastreio nunca deve derrubar a UI */
  }
}

export const trackWhatsApp = (origem) => track('whatsapp_click', { origem })
