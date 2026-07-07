import { info } from '../data/info'

// Gera e baixa um .vcf a partir dos dados em info.js — um toque adiciona
// o Carlos na agenda do celular do cliente. Sem dependência externa.
export function baixarVCard() {
  const vcf = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${info.nome};;;`,
    `FN:${info.nome}`,
    `TITLE:${info.cargo}`,
    `TEL;TYPE=CELL:+${info.whatsapp}`,
    `TEL;TYPE=WORK,VOICE:+${info.telefone}`,
    `EMAIL;TYPE=WORK:${info.email}`,
    'END:VCARD',
  ].join('\r\n')

  const url = URL.createObjectURL(new Blob([vcf], { type: 'text/vcard' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${info.nome.replace(/\s+/g, '-')}.vcf`
  a.click()
  URL.revokeObjectURL(url)
}
