import { motion } from 'framer-motion'
import Reveal from './ui/Reveal'
import SheenButton from './ui/SheenButton'
import { info, whatsappLink } from '../data/info'
import { baixarVCard } from '../lib/vcard'
import { trackWhatsApp } from '../lib/track'
import {
  WhatsAppIcon,
  MailIcon,
  PhoneIcon,
  DownloadIcon,
  SaveContactIcon,
} from './ui/icons'

export default function Contato() {
  const contatos = [
    {
      Icon: WhatsAppIcon,
      label: 'WhatsApp',
      valor: 'Resposta rápida',
      href: whatsappLink(),
      externo: true,
      destaque: true,
      onClick: () => trackWhatsApp('secao_contato'),
    },
    {
      Icon: PhoneIcon,
      label: 'Telefone',
      valor: info.telefoneDisplay,
      href: `tel:+${info.telefone}`,
    },
    {
      Icon: MailIcon,
      label: 'E-mail',
      valor: info.email,
      href: `mailto:${info.email}`,
    },
    info.catalogoUrl && {
      Icon: DownloadIcon,
      label: 'Catálogo',
      valor: 'Baixar PDF',
      href: info.catalogoUrl,
      externo: true,
    },
  ].filter(Boolean)

  return (
    <section id="contato" className="border-t hairline px-6 py-24 md:px-12 md:py-32">
      <Reveal className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Vamos falar
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white md:text-6xl">
          Peça seu orçamento agora.
        </h2>
        <p className="mt-6 text-lg text-steel/70">
          Escolha o canal que preferir. O WhatsApp costuma ser o mais rápido.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {contatos.map(({ Icon, label, valor, href, externo, destaque, onClick }, i) => (
          <Reveal key={label} delay={i * 0.07}>
            <motion.a
              href={href}
              target={externo ? '_blank' : undefined}
              rel={externo ? 'noopener noreferrer' : undefined}
              onClick={onClick}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              className={`sheen group flex items-center gap-5 border p-6 transition-colors duration-300 md:p-8 ${
                destaque
                  ? 'border-accent/40 bg-accent/10 hover:bg-accent/20'
                  : 'hairline bg-graphite-900 hover:bg-graphite-800'
              }`}
            >
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center border ${
                  destaque ? 'border-accent/50 text-accent' : 'hairline text-steel'
                }`}
              >
                <Icon className="h-7 w-7" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.2em] text-steel/50">
                  {label}
                </span>
                <span className="mt-1 block truncate font-display text-lg font-semibold text-white">
                  {valor}
                </span>
              </span>
              <span className="ml-auto font-display text-2xl text-accent opacity-0 transition-opacity group-hover:opacity-100">
                →
              </span>
            </motion.a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <SheenButton
          as="button"
          type="button"
          variant="steel"
          onClick={baixarVCard}
          className="mt-6 w-full sm:w-auto"
        >
          <SaveContactIcon className="h-5 w-5" />
          Salvar Contato
        </SheenButton>
      </Reveal>

      <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t hairline pt-8 text-sm text-steel/50 sm:flex-row sm:items-center">
        <span className="font-display font-semibold uppercase tracking-[0.25em] text-white">
          {info.nome}
          <span className="text-accent">.</span>
        </span>
        <span>
          © {new Date().getFullYear()} — Soluções em Aço Inox
          {info.cnpj && <span className="ml-2 text-steel/40">· CNPJ {info.cnpj}</span>}
        </span>
      </footer>
    </section>
  )
}
