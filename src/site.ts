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

export const NAV = [
  { href: '/#manifesto', label: 'Manifesto' },
  { href: '/noticias/', label: 'Notícias' },
  { href: '/substituido/', label: 'Fui substituído' },
  { href: '/perspectiva/', label: 'Perspectiva' },
  { href: '/podcast/', label: 'Podcast' },
];

export const CTA = { href: '/participe/', label: 'Participe' };
