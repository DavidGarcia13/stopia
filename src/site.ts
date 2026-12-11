// Configurações gerais do site — edite aqui.
export const SITE = {
  nome: 'STOPIA',
  slogan: 'Regulação da IA já.',
  descricao:
    'STOP IA — um movimento pela criação urgente de normas para o desenvolvimento e uso da inteligência artificial.',
  email: 'contato@stopia.com.br', // TROCAR
  podcast: {
    nome: 'STOPIA Podcast',
    frequencia: 'Novo episódio toda semana', // ex.: 'Novo episódio toda segunda-feira'
    spotify: '', // link do programa
    apple: '',
    youtube: '',
  },
  // Formulário de inscrição (Brevo). Deixe "action" vazio para modo demonstração.
  brevo: {
    action: 'https://882c2445.sibforms.com/serve/MUIFAFzMGkAV-OOQ7-jSioX_L1i5mMnBBtJeFs1AWvIZU25RydKtXbrJIHJpEt8zk6_AQu_GTL5BOPs1-cl4WfEUjaj6Gy7SxXRADBF80UBReLFxiZouvgfv1L5tvJsfRKR1QjuJLB8RL-ow15pjhBEnClGsXcsGGgjIIvsUat_udZjOmvGQfpxqDff0l7camneI4t9UPXxC5_6NYg==',
    campoNome: 'NOME', // atributo de nome na Brevo
  },
  // Só mostra o contador público a partir deste número de participantes
  contadorMinimo: 50,
  redes: {
    instagram: '',
    linkedin: '',
    youtube: '',
  },
};

// Quem está por trás do STOPIA
export const AUTOR = {
  nome: 'David Garcia',
  titulo: 'Engenheiro de dados · Especialista em IA aplicada',
  local: 'Goiânia, GO',
  bioCurta:
    'Engenheiro de dados e especialista em Inteligência Artificial Aplicada. Conhece por dentro como os modelos são construídos — e justamente por isso defende que eles precisam de regras.',
  formacao: [
    { curso: 'Especialização em Inteligência Artificial Aplicada', inst: 'IFG' },
    { curso: 'Especialização em Banco de Dados com Big Data', inst: 'UFG' },
    { curso: 'Pós-graduação em Sistemas de Informação', inst: 'FAVENI' },
    { curso: 'Graduação em Análise e Desenvolvimento de Sistemas', inst: 'IF Goiano' },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/david-garcia-931196a7/' },
    { label: 'Site pessoal', href: 'https://plugadosdev.com.br/' },
    { label: 'GitHub', href: 'https://github.com/DavidGarcia13' },
    { label: 'Currículo Lattes', href: 'http://lattes.cnpq.br/5984559438351379' },
  ],
};

export const NAV = [
  { href: '/#manifesto', label: 'Manifesto' },
  { href: '/noticias/', label: 'Notícias' },
  { href: '/substituido/', label: 'Fui substituído' },
  { href: '/perspectiva/', label: 'Perspectiva' },
  { href: '/podcast/', label: 'Podcast' },
  { href: '/sobre/', label: 'Quem sou' },
];

export const CTA = { href: '/participe/', label: 'Participe' };
