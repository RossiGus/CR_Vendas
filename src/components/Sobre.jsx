import Reveal from './ui/Reveal'

const stats = [
  { valor: '+3', label: 'Anos no mercado de inox' },
  { valor: 'Brasil', label: 'Atendimento em todo o país' },
  { valor: '24h', label: 'Retorno de orçamento' },
]

export default function Sobre() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden border-t hairline px-6 py-24 md:px-12 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-brushed opacity-20" />
      <div className="relative z-10 grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
            Confiança & Experiência
          </p>
          <div className="mt-5 inline-flex items-center gap-3 rounded-md bg-white px-4 py-2">
            <img
              src="/img/furo-express.png"
              alt="Furo Express"
              className="h-6 w-auto"
            />
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white md:text-5xl">
            Anos vendendo inox de verdade, não só metragem.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel/80">
            Conheço na prática cada acabamento, espessura e aplicação do aço
            inox. Meu compromisso é entregar a chapa certa, no acabamento certo
            e no prazo combinado, com atendimento pessoal do primeiro contato à
            entrega.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-steel/60">
            Do balcão de uma cozinha industrial à fachada de um projeto
            arquitetônico, você fala direto comigo, sem intermediário e sem
            enrolação. Trabalho pela{' '}
            <span className="text-steel">Furo Express</span> e atendo o Brasil
            inteiro: você faz o pedido, eu cuido do frete e a chapa chega onde a
            sua obra estiver.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden border hairline bg-white/[0.06]">
            {stats.map((s) => (
              <div key={s.label} className="bg-graphite-900 p-5 md:p-6">
                <div className="font-display text-3xl font-bold text-accent md:text-4xl">
                  {s.valor}
                </div>
                <div className="mt-2 text-xs uppercase tracking-wide text-steel/60">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="sheen relative mx-auto aspect-[4/5] max-w-md overflow-hidden border hairline">
            <img
              src="/img/carlos.png"
              alt="Carlos Rogério"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-accent" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
