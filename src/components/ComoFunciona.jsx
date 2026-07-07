import Reveal from './ui/Reveal'
import { info } from '../data/info'

const passos = [
  {
    n: '01',
    titulo: 'Envie a medida',
    texto: 'Manda a dimensão, o acabamento e a quantidade pelo WhatsApp — pode ser foto do projeto.',
  },
  {
    n: '02',
    titulo: 'Orçamento em 24h',
    texto: 'Retorno com preço, prazo e a chapa certa pra sua aplicação. Sem compromisso.',
  },
  {
    n: '03',
    titulo: 'Produção e entrega',
    texto: 'Corte sob medida, acabamento conferido e entrega no prazo combinado.',
  },
]

export default function ComoFunciona() {
  const selos = [
    info.regiao && `Atende ${info.regiao}`,
    info.emiteNF && 'Emitimos Nota Fiscal',
    info.horario,
  ].filter(Boolean)

  return (
    <section
      id="como-funciona"
      className="border-t hairline px-6 py-24 md:px-12 md:py-32"
    >
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Simples e direto
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight text-white md:text-5xl">
          Do orçamento à entrega em 3 passos.
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border hairline bg-white/[0.06] md:grid-cols-3">
        {passos.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.08}>
            <article className="sheen group h-full bg-graphite-900 p-8 transition-colors duration-300 hover:bg-graphite-800">
              <span className="font-display text-5xl font-bold text-graphite-600 transition-colors group-hover:text-accent">
                {p.n}
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {p.titulo}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel/70">{p.texto}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {selos.length > 0 && (
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-3">
            {selos.map((s) => (
              <span
                key={s}
                className="border hairline bg-graphite-900 px-4 py-2 text-xs uppercase tracking-wide text-steel/80"
              >
                <span className="mr-2 text-accent">✓</span>
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      )}
    </section>
  )
}
