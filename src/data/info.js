// EDITE AQUI: dados usados em todo o site (contato, SEO, vCard).
// Telefone/WhatsApp no formato internacional só com dígitos (Brasil = 55 + DDD + número).
export const info = {
  nome: 'Carlos Rogério',
  cargo: 'Soluções Premium em Chapas de Inox',
  whatsapp: '5511933012953', 
  telefoneDisplay: '(11) 93301-2953',
  telefone: '5511933012953',
  email: 'carlos.rogerio@exemplo.com.br',
  catalogoUrl: '', // '' esconde o botão de catálogo; ou coloque um link/PDF

  regiao: 'todo o Brasil',
  emiteNF: true, 
  horario: 'Seg a Sex, 8h às 18h',
  cnpj: '', // opcional: 'XX.XXX.XXX/0001-XX' (aparece no rodapé se preenchido)

  mensagemWhatsapp:
    'Olá Carlos, vi seu cartão digital e gostaria de um orçamento de chapas de inox.',
}

export const whatsappLink = () =>
  `https://wa.me/${info.whatsapp}?text=${encodeURIComponent(info.mensagemWhatsapp)}`

// Aviso em desenvolvimento se o número estiver claramente incompleto (55 + DDD + 8~9 dígitos = 12~13).
if (import.meta.env?.DEV && info.whatsapp.replace(/\D/g, '').length < 12) {
  console.warn(
    `[info.js] WhatsApp "${info.whatsapp}" parece incompleto — o link do WhatsApp não vai funcionar. Use 55 + DDD + número.`,
  )
}
