// Dados da Baroca Odontologia (Praia Grande, SP).
// Tudo que muda de um cliente para outro está neste arquivo.

const digits = s => (s || '').replace(/\D/g, '');

export const CLINIC = {
  name: 'Baroca Odontologia',
  tagline: '',
  city: 'Praia Grande',
  responsible: 'Dra. Fabiana Baroca',
  phone: '', // ex.: '(13) 90000-0000'  (fixo ou celular)
  whatsapp: '', // ex.: '(13) 90000-0000'  (se tiver, vira o botão principal)
  instagram: '', // ex.: 'baroca.odontologia' (sem @)
  street: 'Av. Pres. Kennedy, 402',
  district: 'Boqueirão, Praia Grande - SP',
  zip: '11701-330',
  hours: '', // ex.: 'Segunda a sexta, 9h às 18h'
  site: '',
  rating: null,
  reviews: null,
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Baroca+Odontologia+Av.+Presidente+Kennedy+402+Boqueir%C3%A3o+Praia+Grande',
  reviewsHref: 'https://www.google.com/maps/search/?api=1&query=Baroca+Odontologia+Praia+Grande'
};

// Botão principal do site: WhatsApp > telefone > mapa.
export const CONTACT = CLINIC.whatsapp
  ? { href: `https://wa.me/55${digits(CLINIC.whatsapp)}`, cta: 'Agendar no WhatsApp', short: 'Agendar', external: true, text: CLINIC.whatsapp }
  : CLINIC.phone
    ? { href: `tel:+55${digits(CLINIC.phone)}`, cta: `Ligar ${CLINIC.phone}`, short: 'Ligar', external: false, text: CLINIC.phone }
    : { href: CLINIC.mapsHref, cta: 'Ver no mapa', short: 'Como chegar', external: true, text: '' };

export const NAV = [
  { href: '#inicio', label: 'Início' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#clinica', label: 'A clínica' },
  { href: '#contato', label: 'Contato' }
];

// Ícones: siren, tooth, root, extract, implant, crown, sparkle
export const SERVICES = [
  { id: 'avaliacao', title: 'Avaliação do sorriso', text: 'Primeira conversa para entender o que você quer mudar, avaliar o seu caso e explicar cada etapa antes de começar.', icon: 'tooth' },
  { id: 'facetas', title: 'Facetas em resina', text: 'Mudam a forma, o tamanho e a cor dos dentes da frente, com resultado natural e planejado para o seu rosto.', icon: 'sparkle' },
  { id: 'clareamento', title: 'Clareamento dental', text: 'Dentes mais claros com acompanhamento profissional e cuidado com a sensibilidade.', icon: 'sparkle' },
  { id: 'restauracao', title: 'Restaurações estéticas', text: 'Resina na cor do seu dente, para reconstruir ou refazer restaurações sem aparecer.', icon: 'tooth' },
  { id: 'espacos', title: 'Fechamento de espaços', text: 'Fecha espaços entre os dentes e corrige formas irregulares com resina.', icon: 'crown' },
  { id: 'lascados', title: 'Reparo de dentes lascados', text: 'Recupera dentes quebrados ou lascados e devolve a forma original do sorriso.', icon: 'tooth' },
  { id: 'limpeza', title: 'Limpeza e prevenção', text: 'Profilaxia e orientação para manter o resultado dos tratamentos por mais tempo.', icon: 'tooth' }
];

export const MARQUEE = ['Facetas em resina', 'Estética dental', 'Clareamento', 'Restaurações estéticas', 'Fechamento de espaços', 'Limpeza e prevenção'];

// Só trechos reais de avaliações do Google. Lista vazia esconde a seção.
export const REVIEWS = [];

export const ABOUT = {
  title: 'Estética dental com cuidado e planejamento',
  lead: 'A Baroca Odontologia fica na Av. Presidente Kennedy, 402, no Boqueirão, em Praia Grande. O foco é a estética do sorriso, com facetas em resina e outros tratamentos para deixar os dentes mais harmônicos, sob responsabilidade da Dra. Fabiana Baroca.',
  traits: [
    { t: 'Resultado natural', d: 'Cada sorriso é planejado para combinar com o seu rosto, sem exagero.' },
    { t: 'Explicação clara', d: 'Você entende cada etapa do tratamento antes de começar.' },
    { t: 'Orçamento antes de começar', d: 'Valores combinados com transparência, sem surpresa no final.' }
  ]
};

export const STEPS = [
  { title: 'Fale com a clínica', text: 'Conte o que você gostaria de mudar no seu sorriso e escolha um horário para a avaliação.' },
  { title: 'Venha conhecer', text: 'Na avaliação, a equipe analisa o seu caso e mostra as opções de tratamento.' },
  { title: 'Cuidamos do seu sorriso', text: 'Combinamos o orçamento e fazemos o tratamento passo a passo, com você acompanhando.' }
];
