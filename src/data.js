export const CLINIC = {
  name: 'Comsorriso',
  tagline: 'Dentistas 24h',
  phone: '(13) 3327-8992',
  phoneHref: 'tel:+551333278992',
  street: 'R. República do Peru, 56',
  district: 'Ponta da Praia, Santos - SP',
  zip: '11030-290',
  plusCode: '2M6W+9X Ponta da Praia',
  site: 'dentista24horasemsantos.com.br',
  rating: 4.8,
  reviews: 446,
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Comsorriso+Dentistas+24h+R.+Rep%C3%BAblica+do+Peru+56+Santos',
  reviewsHref:
    'https://www.google.com/maps/search/?api=1&query=Comsorriso+Dentistas+24h+Ponta+da+Praia+Santos'
};

export const NAV = [
  { href: '#inicio', label: 'Início' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#clinica', label: 'A clínica' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#contato', label: 'Contato' }
];

export const SERVICES = [
  {
    id: 'urgencia',
    title: 'Urgência 24 horas',
    text: 'Dor forte, dente quebrado, inchaço ou sangramento. Atendemos de madrugada, aos domingos e feriados, sem agendamento.',
    icon: 'siren'
  },
  { id: 'geral', title: 'Clínica geral', text: 'Avaliação, limpeza, restaurações e prevenção para a família toda.', icon: 'tooth' },
  { id: 'canal', title: 'Tratamento de canal', text: 'Endodontia para salvar o dente e acabar com a dor na raiz.', icon: 'root' },
  { id: 'siso', title: 'Extrações e siso', text: 'Cirurgias orais com anestesia e acompanhamento no pós-operatório.', icon: 'extract' },
  { id: 'implante', title: 'Implantes', text: 'Reposição fixa de dentes perdidos para voltar a mastigar e sorrir sem receio.', icon: 'implant' },
  { id: 'protese', title: 'Próteses', text: 'Coroas, pontes e dentaduras ajustadas com cuidado ao seu sorriso.', icon: 'crown' },
  { id: 'estetica', title: 'Estética e clareamento', text: 'Clareamento, facetas e ajustes para um sorriso mais claro e harmônico.', icon: 'sparkle' }
];

export const MARQUEE = [
  'Urgência 24h',
  'Tratamento de canal',
  'Extração de siso',
  'Implantes',
  'Próteses',
  'Clareamento',
  'Restaurações',
  'Limpeza'
];

// Trechos reais de avaliações públicas do Google da unidade Ponta da Praia.
export const REVIEWS = [
  {
    quote:
      'Essa avaliação vai em especial para o doutor da urgência/emergência, Dr. Edmundo Roque. Uma pessoa incrível! Atendimento humano. Cuidadoso e paciente. Super recomendo.',
    tag: 'Urgência'
  },
  { quote: 'Rápidos, preços justos, confiáveis, com bons profissionais.', tag: 'Atendimento' },
  { quote: 'Ótimo atendimento, ótima estrutura, limpeza e gentileza da recepção.', tag: 'Estrutura' },
  { quote: 'Ajudam em tudo, o serviço em si dá comsorriso. No geral, nota mil!', tag: 'Experiência' }
];

export const STEPS = [
  { title: 'Ligue para nós', text: 'Conte o que está sentindo pelo (13) 3327-8992. A equipe orienta você na hora.' },
  { title: 'Venha à clínica', text: 'R. República do Peru, 56, na Ponta da Praia. Estamos abertos agora, qualquer que seja o horário.' },
  { title: 'Cuidamos da dor', text: 'Primeiro o alívio. Depois explicamos com calma o tratamento e os próximos passos.' }
];
