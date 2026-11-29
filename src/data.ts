export const profile = {
  name: 'Milleny Santos',
  fullName: 'Milleny Santos',
  phoneDisplay: '(81) 98592-5480',
  whatsapp:
    'https://wa.me/5581985925480?text=Ol%C3%A1%2C%20Milleny!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.',
  email: 'millenyk15@gmail.com',
  instagram: '@m.ssantt',
  instagramUrl: 'https://instagram.com/m.ssantt',
  city: 'Jaboatão dos Guararapes, PE',
}

export const nav = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'cursos', label: 'Cursos' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'contato', label: 'Contato' },
]

export const treatments = [
  'Limpeza de pele',
  'Peelings',
  'Drenagem linfática',
  'LEDterapia',
  'Cosmetologia',
  'Nutracêuticos',
  'Peptídeos',
  'Exossomos',
  'PDRN',
  'Biossegurança',
]

export const manifesto =
  'Acredito que cuidar da pele é também cuidar de quem chega até a cabine. Quero unir técnica, biossegurança e um atendimento acolhedor para que cada cliente saia mais confiante do que entrou.'

export const facts = [
  { label: 'Graduação', value: 'Tecnólogo em Estética e Cosmética' },
  { label: 'Instituição', value: 'Faculdade Cespu Europa' },
  { label: 'Andamento', value: '2º período, conclusão prevista em 2028' },
  { label: 'Procuro', value: 'Estágio ou emprego em clínica, spa ou espaço de estética' },
]

export type CourseArea = 'Facial' | 'Corporal' | 'Regenerativa'

export interface Course {
  title: string
  area: CourseArea
  text: string
  topics: string[]
}

export const courses: Course[] = [
  {
    title: 'Limpeza de Pele',
    area: 'Facial',
    text: 'Protocolo completo de limpeza facial, da higienização à finalização, respeitando o tipo e a sensibilidade de cada pele.',
    topics: ['Higienização', 'Extração', 'Finalização'],
  },
  {
    title: 'Cosmetologia, Nutracêuticos e Peelings',
    area: 'Facial',
    text: 'Teoria e prática clínica sobre ativos cosméticos, suplementação nutracêutica e aplicação de peelings.',
    topics: ['Ativos cosméticos', 'Nutracêuticos', 'Peelings', 'Prática clínica'],
  },
  {
    title: 'Drenagem Linfática + LEDterapia',
    area: 'Corporal',
    text: 'Técnica manual de drenagem linfática associada à fototerapia com LED para potencializar os resultados.',
    topics: ['Drenagem manual', 'LEDterapia'],
  },
  {
    title: 'Peptídeos e Medicina Regenerativa na HOF',
    area: 'Regenerativa',
    text: 'Uso de peptídeos e fundamentos de medicina regenerativa aplicados à harmonização orofacial.',
    topics: ['Peptídeos', 'Medicina regenerativa', 'HOF'],
  },
  {
    title: 'Masterclass em Exossomos e PDRN',
    area: 'Regenerativa',
    text: 'Biotecnologia a favor da pele: exossomos e PDRN na regeneração tecidual e no rejuvenescimento.',
    topics: ['Exossomos', 'PDRN', 'Biotecnologia'],
  },
]

export interface Step {
  year: string
  title: string
  place: string
  period: string
  text: string
  /** Como essa vivência agrega à área de estética */
  gain?: string
}

export const journey: Step[] = [
  {
    year: '2022',
    title: 'Ensino Médio',
    place: 'Concluído',
    period: '2022',
    text: 'Conclusão do ensino médio.',
  },
  {
    year: '2023',
    title: 'Recepcionista',
    place: 'FisioMais, clínica de fisioterapia',
    period: 'Jan 2023 – Fev 2023',
    text: 'Recepção e atendimento ao cliente, preenchimento de fichas e agendamento de atendimentos e consultas.',
    gain: 'Primeiro contato com a rotina de uma clínica de reabilitação corporal, área próxima da estética corporal e da drenagem linfática.',
  },
  {
    year: '2024',
    title: 'Vendedora',
    place: 'Grão Empório',
    period: 'Mai 2024 – Fev 2025',
    text: 'Atendimento direto ao cliente, orientação na escolha de produtos e fechamento de vendas.',
    gain: 'Saber indicar o produto certo para cada pessoa ajuda na prescrição de home care, na venda de pacotes e na fidelização de clientes.',
  },
  {
    year: '2025',
    title: 'Recepcionista, Jovem Aprendiz',
    place: 'Real Hospital Português',
    period: 'Ago 2025 – Dez 2026',
    text: 'Acolhimento humanizado, organização do fluxo de pacientes, entrada de fichas para exames, controle de agendas e apoio às rotinas administrativas.',
    gain: 'Vivência hospitalar com biossegurança, sigilo de dados e fichas bem preenchidas (base de uma boa anamnese), além de calma para acolher clientes antes de um procedimento.',
  },
  {
    year: '2026',
    title: 'Graduação em Estética e Cosmética',
    place: 'Faculdade Cespu Europa',
    period: '2026 – 2028, cursando o 2º período',
    text: 'Formação tecnológica com base teórica e prática em tratamentos faciais e corporais, cosmetologia e biossegurança.',
  },
]

export type StrengthIcon = 'shield' | 'spark' | 'heart' | 'calendar'

export const strengths: { icon: StrengthIcon; title: string; text: string }[] = [
  {
    icon: 'shield',
    title: 'Biossegurança',
    text: 'Compromisso com normas rígidas de higiene e esterilização de materiais e ambientes, reforçado pela rotina hospitalar.',
  },
  {
    icon: 'spark',
    title: 'Conhecimento atualizado',
    text: 'Biotecnologia, cosmetologia e terapias estéticas regenerativas como exossomos, PDRN e peptídeos.',
  },
  {
    icon: 'heart',
    title: 'Atendimento humanizado',
    text: 'Facilidade com públicos diversos e inteligência emocional para acolher cada cliente.',
  },
  {
    icon: 'calendar',
    title: 'Organização',
    text: 'Gestão de agendas, fichas de clientes e rotinas administrativas de clínica.',
  },
]

export const traits = [
  'Vivência em ambiente hospitalar',
  'Postura ética e sigilo profissional',
  'Experiência em venda consultiva',
  'Inteligência emocional no atendimento',
  'Cinco especializações já no 2º período',
]
