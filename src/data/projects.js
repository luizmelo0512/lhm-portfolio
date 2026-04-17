// ========================================
// LHM Portfolio — Central Projects Data
// ========================================

//Implementação futura: Tipar tudo com typescript.
//Implementação futura: Criar enuns para categorias e linguagens.
//Implementação futura: Criar um sistema de tags para os projetos.
export const projects = [
  // Pensar na implementação de aba de prints e imagens.
  {
    title: 'My Finance',
    slug: 'my-finance',
    description: 'Sistema financeiro pessoal completo com gestão de dívidas, reservas, metas financeiras e geração de extratos em PDF. Inclui cálculo de juros compostos e sincronização em tempo real.',
    category: 'Pessoal',
    languages: [
      { name: 'React', color: '#61DAFB' },
      { name: 'Firebase', color: '#FFCA28' },
      { name: 'JavaScript', color: '#F7DF1E' },
    ],
    highlights: ['Sincronização em tempo real', 'Geração de PDF', 'PWA offline'],
    bgGradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    link: 'https://app.lhmtech.online',
  },
  {
    title: 'Sistema HomeCare',
    slug: 'sistema-homecare',
    description: 'Plataforma completa para gestão de atendimento domiciliar hospitalar. Controle de enfermeiros, pacientes, agendamentos e prontuário eletrônico com alta disponibilidade.',
    category: 'Profissional',
    languages: [
      { name: 'Angular', color: '#DD0031' },
      { name: 'Java Spring', color: '#6DB33F' },
      { name: 'PostgreSQL', color: '#336791' },
    ],
    highlights: ['Alta disponibilidade', 'Prontuário eletrônico', 'Integração hospitalar'],
    bgGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  },
  {
    title: 'Plataforma de Telemedicina',
    slug: 'plataforma-telemedicina',
    description: 'Aplicativo multiplataforma para agendamento e atendimento médico online com videochamadas integradas, prontuário eletrônico e notificações push.',
    category: 'Profissional',
    languages: [
      { name: 'Flutter', color: '#02569B' },
      { name: 'Dart', color: '#0175C2' },
      { name: 'Firebase', color: '#FFCA28' },
    ],
    highlights: ['Mobile e Web', 'Tempo real', 'Videochamadas'],
    bgGradient: 'linear-gradient(135deg, #0d1117 0%, #161b22 50%, #1f2937 100%)',
  },
  {
    title: 'Portal de Obras',
    slug: 'portal-obras',
    description: 'Sistema completo para gestão de obras e estruturas de empreiteiras de grande porte. KanBan integrado, controle de tarefas, materiais e cronogramas em tempo real.',
    category: 'Profissional',
    languages: [
      { name: 'React', color: '#61DAFB' },
      { name: 'PHP', color: '#777BB4' },
      { name: 'MySQL', color: '#4479A1' },
    ],
    highlights: ['KanBan integrado', 'Gestão de materiais', 'Relatórios em tempo real'],
    bgGradient: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 50%, #1f0f3a 100%)',
  },
  {
    title: 'Shopping Center Management',
    slug: 'shopping-management',
    description: 'Soluções para gestão de shoppings centers incluindo migração de sistema legado para React, com painéis administrativos e controle de operações.',
    category: 'Profissional',
    languages: [
      { name: 'React', color: '#61DAFB' },
      { name: 'Next.js', color: '#ffffff' },
      { name: 'Laravel', color: '#FF2D20' },
    ],
    highlights: ['Migração de legado', 'Painel administrativo', 'Multi-tenant'],
    bgGradient: 'linear-gradient(135deg, #0c0c1d 0%, #1a1a3e 50%, #0c1445 100%)',
  },
  {
    title: 'Prontuário Eletrônico',
    slug: 'prontuario-eletronico',
    description: 'Sistema de prontuário eletrônico do paciente para controle hospitalar de uma grande multinacional. Formulários dinâmicos, histórico completo e segurança avançada.',
    category: 'Profissional',
    languages: [
      { name: 'Angular', color: '#DD0031' },
      { name: 'Java Spring', color: '#6DB33F' },
      { name: 'PostgreSQL', color: '#336791' },
    ],
    highlights: ['Multinacional', 'Escalabilidade', 'Segurança avançada'],
    bgGradient: 'linear-gradient(135deg, #141e30 0%, #243b55 50%, #141e30 100%)',
  },
]

export const categories = ['Todos', 'Profissional', 'Pessoal']
