import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Hero from './components/Hero'
import Diferenciais from './components/Diferenciais'
import Produtos from './components/Produtos'
import ComoFunciona from './components/ComoFunciona'
import Sobre from './components/Sobre'
import Avaliacoes from './components/Avaliacoes'
import Contato from './components/Contato'
import { info, whatsappLink } from './data/info'
import { trackWhatsApp } from './lib/track'
import { WhatsAppIcon } from './components/ui/icons'

// SEO: injeta JSON-LD LocalBusiness a partir do info.js (fonte única).
function useJsonLd() {
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: `${info.nome} — Chapas de Inox`,
      description: info.cargo,
      telephone: `+${info.telefone}`,
      email: info.email,
      areaServed: info.regiao || undefined,
      priceRange: '$$',
      url: window.location.origin,
      image: `${window.location.origin}/og-image.png`,
    }
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.text = JSON.stringify(data)
    document.head.appendChild(s)
    return () => document.head.removeChild(s)
  }, [])
}

export default function App() {
  useJsonLd()
  return (
    <main className="mx-auto max-w-7xl">
      <Hero />
      <Diferenciais />
      <Produtos />
      <ComoFunciona />
      <Sobre />
      <Avaliacoes />
      <Contato />

      {/* CTA flutuante fixo (mobile-first: sempre a um toque do WhatsApp) */}
      <motion.a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        onClick={() => trackWhatsApp('botao_flutuante')}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="sheen fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-graphite-950 shadow-lg shadow-accent/30"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </motion.a>
    </main>
  )
}
