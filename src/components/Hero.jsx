import { motion } from 'framer-motion'
import SheenButton from './ui/SheenButton'
import { info, whatsappLink } from '../data/info'
import { trackWhatsApp } from '../lib/track'
import { WhatsAppIcon, ArrowDownIcon } from './ui/icons'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <header className="relative flex min-h-screen flex-col justify-between overflow-hidden">
      {/* textura de aço escovado ao fundo */}
      <div className="pointer-events-none absolute inset-0 bg-brushed opacity-[0.35]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      {/* monograma CR de fundo, com destaque em laranja */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-1/2 hidden -translate-y-1/2 select-none font-display font-bold leading-none tracking-tighter lg:block"
      >
        <span className="text-[26rem] xl:text-[32rem]">
          <span className="text-white/[0.06]">C</span>
          <span className="text-accent/25">R</span>
        </span>
      </div>

      {/* barra superior minimalista */}
      <div className="relative z-10 flex items-center justify-between border-b hairline px-6 py-5 md:px-12">
        <span className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-white">
          CR<span className="text-accent">.</span>Inox
        </span>
        <span className="hidden text-xs uppercase tracking-[0.2em] text-steel/60 sm:block">
          Aço Inoxidável • Premium
        </span>
      </div>

      {/* conteúdo central */}
      <div className="relative z-10 flex flex-1 items-center px-6 py-16 md:px-12">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-accent"
        >
          Especialista em Chapas de Inox
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-6xl font-bold leading-[0.9] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl"
        >
          Carlos
          <br />
          <span className="text-steel">Rogério</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-xl text-lg text-steel/80 md:text-xl"
        >
          {info.cargo}. Qualidade de acabamento, prazo confiável e atendimento
          direto para obras, indústria e projetos sob medida.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
          <SheenButton
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsApp('hero')}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar no WhatsApp
          </SheenButton>
          <SheenButton href="#contato" variant="steel">
            Ver Contatos
          </SheenButton>
        </motion.div>
      </motion.div>
      </div>

      {/* rodapé do hero */}
      <motion.a
        href="#diferenciais"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative z-10 flex items-center justify-between border-t hairline px-6 py-5 text-xs uppercase tracking-[0.2em] text-steel/60 transition-colors hover:text-white md:px-12"
      >
        <span>Role para conhecer</span>
        <ArrowDownIcon className="h-4 w-4 animate-bounce text-accent" />
      </motion.a>
    </header>
  )
}
