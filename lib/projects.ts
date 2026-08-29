export type ProjectCategory = 'web' | 'mobile' | 'tools' | 'data'

export interface Project {
  slug: string
  title: string
  description: string
  role: string
  focus: string
  tags: string[]
  github?: string
  demo?: string
  demoLabel?: string
  category: ProjectCategory
  categoryLabel: string
  caseStudy: {
    challenge: string
    approach: string
    architecture: string[]
    learnings: string
  }
}

export const projects: Project[] = [
  {
    slug: 'historico-universitario',
    title: 'Histórico Acadêmico Online',
    description: 'Plataforma acadêmica completa para organizar o histórico, planejar disciplinas, acompanhar o progresso e colaborar com outros estudantes.',
    role: 'Full-stack',
    focus: 'Planejamento acadêmico e colaboração',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Recharts'],
    demo: 'https://historicoacademico.com.br/',
    demoLabel: 'Acessar plataforma',
    category: 'tools',
    categoryLabel: 'Ferramentas',
    caseStudy: {
      challenge: 'Reduzir o esforço de organizar a vida acadêmica: consultar o histórico, entender o que falta para concluir o curso, planejar o próximo semestre e colaborar com colegas.',
      approach: 'A plataforma transforma um PDF do SIGAA em um painel com CR, progresso por categoria, recomendações de disciplinas, previsão de formatura, simulador de notas e grade de horários. A experiência se expande para grupos de estudo com Kanban, materiais e mapas mentais colaborativos.',
      architecture: ['Aplicação com Next.js App Router, TypeScript, Tailwind e componentes acessíveis', 'Firebase para autenticação, Firestore, Storage e sincronização em tempo real', 'Recharts, React Flow e Dagre para indicadores, mapas mentais e organização visual', 'Firebase Admin, Amazon SES, Gemini e Stripe apoiando segurança, comunicação, análise de materiais e recursos premium'],
      learnings: 'Um produto acadêmico robusto precisa conectar dado, decisão e colaboração. Importar o histórico é só o começo; o valor aparece quando o estudante entende o próximo passo e consegue agir sobre ele.',
    },
  },
  {
    slug: 'garranchos',
    title: 'Garranchos',
    description: 'Whiteboard online inspirado no Excalidraw para desenhar, criar diagramas e organizar ideias sem login.',
    role: 'Produto web',
    focus: 'Canvas interativo e edição no navegador',
    tags: ['Next.js', 'TypeScript', 'Canvas API', 'Zustand'],
    github: 'https://github.com/LuisT-ls/excalidraw',
    demo: 'https://garranchos.vercel.app/',
    category: 'tools',
    categoryLabel: 'Ferramentas',
    caseStudy: {
      challenge: 'Criar um espaço de trabalho visual que permitisse desenhar, diagramar e organizar ideias com a leveza de um rascunho, sem exigir conta ou backend.',
      approach: 'A aplicação foi construída em torno de um editor baseado em Canvas, com ferramentas de desenho, formas com aparência manual, edição por seleção e persistência local. O produto também oferece exportação em diferentes formatos e links compartilháveis em modo de leitura.',
      architecture: ['Interface com Next.js, React e TypeScript', 'Renderização do quadro com Canvas API, rough.js e perfect-freehand', 'Estado do editor organizado com Zustand', 'Persistência local e compactação de cenas em links compartilháveis', 'Exportação para PNG, SVG, PDF, PPTX e JSON'],
      learnings: 'O projeto mostrou como um editor visual precisa equilibrar liberdade e previsibilidade: atalhos, guias, histórico, gestos e feedback visual são tão importantes quanto as ferramentas de desenho.',
    },
  },
  {
    slug: 'fake-lumos',
    title: 'Fake Lumos',
    description: 'Verificador de notícias com IA, análise de confiabilidade, fontes complementares e recursos de acessibilidade em três idiomas.',
    role: 'Produto com IA',
    focus: 'Verificação responsável e acessível',
    tags: ['Next.js', 'TypeScript', 'Gemini', 'i18n'],
    github: 'https://github.com/LuisT-ls/Fakelumos1',
    demo: 'https://fakelumos.vercel.app/',
    category: 'web',
    categoryLabel: 'Web',
    caseStudy: {
      challenge: 'Ajudar pessoas a examinar conteúdos potencialmente enganosos com mais contexto, sem apresentar a análise automatizada como uma verdade absoluta.',
      approach: 'A experiência combina validação de entrada, análise com Gemini, busca complementar opcional, histórico local e explicações sobre limitações e sinais encontrados. A interface também foi pensada para diferentes idiomas e necessidades de acessibilidade.',
      architecture: ['Aplicação com Next.js App Router e TypeScript', 'Rota de verificação integrada ao Google Gemini', 'Internacionalização com rotas para português, inglês e espanhol', 'Histórico local e controles de contraste, tipografia e navegação por teclado'],
      learnings: 'Interfaces de IA precisam tornar a incerteza visível. Explicar critérios, fontes e limitações é tão importante quanto exibir uma classificação.',
    },
  },
  {
    slug: 'delivery-saas',
    title: 'Delivery SaaS',
    description: 'Sistema de delivery multi-restaurante com PWA, painel administrativo e acompanhamento de pedidos em tempo real.',
    role: 'Produto web',
    focus: 'Operação multi-restaurante e pedidos em tempo real',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'PWA'],
    github: 'https://github.com/LuisT-ls/delivery-saas',
    category: 'web',
    categoryLabel: 'Web',
    caseStudy: {
      challenge: 'Organizar a operação de um delivery em um único fluxo, conectando pedidos, gestão administrativa e pagamento.',
      approach: 'A solução foi organizada em áreas para cardápio, operação e acompanhamento dos pedidos, priorizando a atualização rápida do status e a continuidade do uso em dispositivos móveis.',
      architecture: ['Interface web com Next.js e TypeScript', 'Persistência e autenticação com Firebase', 'PWA com cache, notificações e sincronização em segundo plano', 'Painel operacional preparado para múltiplos restaurantes'],
      learnings: 'O projeto reforçou a importância de modelar estados de pedido com clareza e de manter o fluxo operacional simples para quem precisa tomar decisões rapidamente.',
    },
  },
  {
    slug: 'sistema-venda-ingressos',
    title: 'Sistema de Venda de Ingressos',
    description: 'Plataforma para venda e gerenciamento de ingressos com carrinho de compras, validação de assentos e processamento de pedidos.',
    role: 'Frontend',
    focus: 'Fluxo de compra e validação de assentos',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    category: 'web',
    categoryLabel: 'Web',
    caseStudy: {
      challenge: 'Criar uma jornada de compra compreensível, evitando conflitos de assentos e reduzindo dúvidas durante a seleção do ingresso.',
      approach: 'O fluxo foi dividido em seleção, carrinho e processamento do pedido, com validações no momento em que o usuário toma cada decisão.',
      architecture: ['Interface construída com HTML, CSS e JavaScript', 'Estado do carrinho controlado no cliente', 'Validação de assentos antes do fechamento do pedido', 'Separação visual entre descoberta, seleção e confirmação'],
      learnings: 'A experiência mostrou como feedback imediato e hierarquia visual são essenciais em fluxos de compra com escolhas irreversíveis.',
    },
  },
  {
    slug: 'meu-orcamento',
    title: 'Meu Orçamento',
    description: 'SaaS para criar, compartilhar e acompanhar propostas comerciais com PDFs, dashboard analítico e notificações em tempo real.',
    role: 'Full-stack',
    focus: 'Propostas comerciais e acompanhamento de aprovações',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    github: 'https://github.com/LuisT-ls/meu-orcamento',
    demo: 'https://meu-orcamento-jade.vercel.app/',
    category: 'web',
    categoryLabel: 'Web',
    caseStudy: {
      challenge: 'Ajudar profissionais autônomos e pequenas empresas a transformar a criação de orçamentos em um fluxo claro, compartilhável e fácil de acompanhar.',
      approach: 'O produto conecta cadastro de clientes, criação de propostas, compartilhamento por link público, geração de PDF e acompanhamento de visualizações, aprovações e rejeições em um único fluxo.',
      architecture: ['Aplicação full-stack com Next.js App Router e API Routes', 'Persistência relacional com PostgreSQL e Prisma', 'Autenticação com NextAuth.js e validação com Zod', 'Geração de PDFs, QR Codes e exportações para apoiar o fluxo comercial'],
      learnings: 'O projeto evidenciou que um SaaS comercial precisa acompanhar a jornada completa: criar, enviar, entender o retorno e agir sobre a decisão do cliente.',
    },
  },
  {
    slug: 'quartil',
    title: 'QUARTIL',
    description: 'Ferramenta estatística para calcular medidas de posição e dispersão, explorar gráficos, gerar tabelas de frequência e exportar resultados.',
    role: 'Produto de dados',
    focus: 'Análise estatística e interpretação visual',
    tags: ['Next.js', 'TypeScript', 'Chart.js', 'PWA'],
    github: 'https://github.com/LuisT-ls/QUARTIL',
    demo: 'https://quartil.vercel.app/',
    category: 'data',
    categoryLabel: 'Dados',
    caseStudy: {
      challenge: 'Permitir que estudantes, professores e profissionais analisem um conjunto de dados e entendam o resultado sem depender de uma ferramenta especializada.',
      approach: 'O produto recebe os dados no navegador, calcula medidas de posição e dispersão, monta tabelas de frequência e apresenta a distribuição em gráficos com uma área educativa para consulta.',
      architecture: ['Aplicação com Next.js App Router e TypeScript', 'Funções separadas para cálculos estatísticos', 'Gráficos interativos com Chart.js', 'Exportação para PDF, TXT, CSV, JSON e XLSX com suporte a uso offline'],
      learnings: 'Ferramentas de dados precisam explicar o resultado, não apenas calculá-lo. A visualização, os rótulos e o conteúdo educativo são parte da funcionalidade.',
    },
  },
  {
    slug: 'conversor-de-imagens',
    title: 'Conversor de Imagens',
    description: 'Suite PWA para converter, editar e comprimir imagens no navegador, com processamento em lote e sem upload dos arquivos.',
    role: 'Produto web',
    focus: 'Privacidade e processamento local de imagens',
    tags: ['Next.js', 'TypeScript', 'Fabric.js', 'PWA'],
    github: 'https://github.com/LuisT-ls/Conversor-Imagens',
    demo: 'https://conversor-imagens.vercel.app/',
    category: 'tools',
    categoryLabel: 'Ferramentas',
    caseStudy: {
      challenge: 'Oferecer uma estação de trabalho para imagens que fosse útil no dia a dia sem exigir upload, conta ou infraestrutura de processamento remoto.',
      approach: 'A ferramenta combina conversão, edição e compressão no navegador, com processamento em lote, comparação antes e depois e histórico local das operações.',
      architecture: ['Aplicação PWA com Next.js, React e TypeScript', 'Canvas e Web Workers para processamento local', 'Editor baseado em Fabric.js', 'Histórico salvo no navegador e downloads sem persistência no servidor'],
      learnings: 'Processar arquivos localmente pode melhorar privacidade e percepção de velocidade quando a tarefa não exige colaboração ou armazenamento remoto.',
    },
  },
]

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}
