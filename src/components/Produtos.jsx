import { useEffect, useState } from 'react'
import Reveal from './ui/Reveal'
import { CloseIcon } from './ui/icons'

const produtos = [
  {
    src: '/img/produtos/produto-3.png',
    titulo: 'Metal Expandido',
    detalhe:
      'Chapa cortada e esticada em losangos vazados. Leve, resistente e deixa passar ar e luz. Vai bem em fachadas, guarda-corpos, proteções de máquina e degraus antiderrapantes.',
  },
  {
    src: '/img/produtos/produto-4.webp',
    titulo: 'Chapa Xadrez Antiderrapante',
    detalhe:
      'Relevo em losango que dá aderência ao piso. Feita para pisos, rampas, degraus e plataformas onde não pode escorregar.',
  },
  {
    src: '/img/produtos/produto-1.png',
    titulo: 'Perfurada Redonda',
    detalhe:
      'Furos redondos alinhados ou alternados. Boa para ventilação, filtragem, controle acústico, painéis decorativos e proteções.',
  },
  {
    src: '/img/produtos/produto-5.png',
    titulo: 'Perfurada Oblonga',
    detalhe:
      'Furos alongados que abrem mais área de passagem. Comum em ventilação, silos, peneiras e revestimentos.',
  },
  {
    src: '/img/produtos/produto-2.png',
    titulo: 'Malha Quadrada',
    detalhe:
      'Tela de fios cruzados em quadrados uniformes. Usada em peneiramento, proteções, gradis e fechamentos.',
  },
]

function ProdutoModal({ produto, onClose }) {
  // ponytail: Escape + trava o scroll do fundo enquanto o modal está aberto
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={produto.titulo}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-hidden border hairline bg-graphite-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/80"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={produto.src}
            alt={`Chapa de inox — ${produto.titulo}`}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="p-6 md:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
            Linha de produtos
          </p>
          <h3 className="mt-3 font-display text-2xl font-bold text-white">
            {produto.titulo}
          </h3>
          <p className="mt-4 leading-relaxed text-steel/80">{produto.detalhe}</p>
          <a
            href="#contato"
            onClick={onClose}
            className="mt-6 inline-block bg-accent px-6 py-3 text-sm font-semibold text-graphite-900 transition hover:opacity-90"
          >
            Pedir orçamento
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Produtos() {
  const [aberto, setAberto] = useState(null)

  return (
    <section id="produtos" className="border-t hairline px-6 py-24 md:px-12 md:py-32">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Linha de produtos
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight text-white md:text-5xl">
          Chapas e telas de inox para cada aplicação.
        </h2>
      </Reveal>

      <div className="mt-14 flex flex-wrap justify-center gap-4">
        {produtos.map((produto, i) => (
          <Reveal
            key={produto.titulo}
            delay={i * 0.08}
            className="grow-0 basis-full sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]"
          >
            <button
              type="button"
              onClick={() => setAberto(produto)}
              className="sheen group block h-full w-full border hairline bg-graphite-900 text-left transition-colors hover:border-accent/50"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={produto.src}
                  alt={`Chapa de inox — ${produto.titulo}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-t hairline p-6">
                <h3 className="font-display text-lg font-semibold text-white">
                  {produto.titulo}
                </h3>
                <span className="text-xs font-medium uppercase tracking-wide text-accent opacity-0 transition-opacity group-hover:opacity-100">
                  Ver detalhes
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {aberto && <ProdutoModal produto={aberto} onClose={() => setAberto(null)} />}
    </section>
  )
}
