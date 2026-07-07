import Reveal from './ui/Reveal'
import { BrushIcon, PolishIcon, CutIcon, BuildingIcon } from './ui/icons'

const cards = [
  {
    Icon: BrushIcon,
    titulo: 'Chapas Escovadas',
    texto: 'Acabamento acetinado uniforme, ideal para fachadas, cozinhas industriais e ambientes de alto tráfego.',
  },
  {
    Icon: PolishIcon,
    titulo: 'Chapas Polidas',
    texto: 'Superfície espelhada de alto brilho para projetos que exigem sofisticação e reflexo impecável.',
  },
  {
    Icon: CutIcon,
    titulo: 'Cortes Sob Medida',
    texto: 'Corte preciso na dimensão exata do seu projeto, reduzindo desperdício e retrabalho.',
  },
  {
    Icon: BuildingIcon,
    titulo: 'Atendimento Corporativo',
    texto: 'Fornecimento recorrente para indústrias, marcenarias e construtoras com prazo garantido.',
  },
]

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="border-t hairline px-6 py-24 md:px-12 md:py-32">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
          O que eu entrego
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight text-white md:text-5xl">
          Foco total em inox, do acabamento ao prazo.
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border hairline bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ Icon, titulo, texto }, i) => (
          <Reveal key={titulo} delay={i * 0.08}>
            <article className="sheen group h-full bg-graphite-900 p-8 transition-colors duration-300 hover:bg-graphite-800">
              <div className="flex h-12 w-12 items-center justify-center border hairline text-accent transition-colors group-hover:border-accent/50">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {titulo}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel/70">{texto}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
