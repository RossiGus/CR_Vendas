import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './ui/Reveal'
import { avaliacoes } from '../data/avaliacoes'
import { StarIcon, QuoteIcon, ChevronIcon } from './ui/icons'

const INTERVALO = 5000 // troca automática a cada 5s

function Estrelas({ nota }) {
  return (
    <div className="flex justify-center gap-1" aria-label={`${nota} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={`h-5 w-5 ${i < nota ? 'text-accent' : 'text-graphite-600'}`}
        />
      ))}
    </div>
  )
}

export default function Avaliacoes() {
  const [i, setI] = useState(0)
  const [pausado, setPausado] = useState(false)
  const total = avaliacoes.length

  const avancar = useCallback(
    (d) => setI((atual) => (atual + d + total) % total),
    [total],
  )

  // auto-play — só pausa no hover/foco (continua automático)
  useEffect(() => {
    if (pausado || total <= 1) return
    const t = setInterval(() => avancar(1), INTERVALO)
    return () => clearInterval(t)
  }, [pausado, total, avancar])

  if (total === 0) return null
  const a = avaliacoes[i]

  return (
    <section id="avaliacoes" className="border-t hairline px-6 py-24 md:px-12 md:py-32">
      <Reveal>
        <p className="text-center text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Quem já comprou
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-4xl font-bold leading-tight text-white md:text-5xl">
          A confiança de quem trabalha com inox.
        </h2>
      </Reveal>

      <div
        className="relative mx-auto mt-14 max-w-3xl"
        role="group"
        aria-roledescription="carrossel de avaliações"
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        onFocusCapture={() => setPausado(true)}
        onBlurCapture={() => setPausado(false)}
      >
        <div className="sheen relative flex min-h-[280px] items-center justify-center overflow-hidden border hairline bg-graphite-900 px-6 py-12 md:px-16">
          <QuoteIcon className="pointer-events-none absolute left-6 top-6 h-10 w-10 text-graphite-700" />
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="text-center"
            >
              <Estrelas nota={a.nota} />
              <blockquote className="mt-6 font-display text-xl leading-relaxed text-white md:text-2xl">
                “{a.texto}”
              </blockquote>
              <figcaption className="mt-6">
                <span className="block font-display font-semibold text-accent">
                  {a.nome}
                </span>
                <span className="mt-0.5 block text-xs uppercase tracking-wide text-steel/50">
                  {a.empresa}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* controles */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => avancar(-1)}
              aria-label="Avaliação anterior"
              className="sheen absolute left-0 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border hairline bg-graphite-800 text-steel transition-colors hover:border-accent/60 hover:text-white"
            >
              <ChevronIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => avancar(1)}
              aria-label="Próxima avaliação"
              className="sheen absolute right-0 top-1/2 flex h-11 w-11 translate-x-1/2 -translate-y-1/2 rotate-180 items-center justify-center border hairline bg-graphite-800 text-steel transition-colors hover:border-accent/60 hover:text-white"
            >
              <ChevronIcon className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </section>
  )
}
