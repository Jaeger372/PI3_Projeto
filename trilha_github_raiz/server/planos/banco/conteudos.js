export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'O que abrange a gestão de conteúdos num site?',
    opts: [
      'Criar, organizar, publicar e manter os conteúdos ao longo do tempo',
      'Apenas escrever o código HTML',
      'Configurar o servidor',
      'Escolher o alojamento'
    ],
    ans: 0,
    hint: 'Não é só escrever: é todo o ciclo de vida do conteúdo.',
    why: 'A gestão de conteúdos cobre todo o ciclo: criação, organização, publicação, atualização e remoção, garantindo que o site se mantém útil e atualizado.'
  },
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'O que é um sistema de gestão de conteúdos (CMS)?',
    opts: [
      'Uma ferramenta que permite criar e publicar conteúdos sem programar',
      'Um tipo de servidor',
      'Uma base de dados relacional',
      'Uma linguagem de programação'
    ],
    ans: 0,
    why: 'Um CMS (como o WordPress) permite gerir páginas, artigos e imagens através de uma interface, sem necessidade de escrever código, o que democratiza a publicação.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [1],
    q: 'Um CMS permite que várias pessoas publiquem conteúdos com diferentes níveis de permissão.',
    ansBool: true,
    why: 'Verdadeiro. Os CMS gerem utilizadores e papéis (administrador, editor, autor), permitindo trabalho em equipa com controlo de quem pode publicar o quê.'
  },
  {
    t: 'order',
    d: 3,
    topics: [2],
    q: 'Ordena os passos para organizar a estrutura de um site.',
    items: [
      'Definir os temas principais de conteúdo',
      'Agrupar os conteúdos em secções lógicas',
      'Construir o menu principal com essas secções',
      'Ligar páginas relacionadas com ligações internas'
    ],
    why: 'Uma boa estrutura começa pelos temas, agrupa-os em secções, reflete-os no menu e liga conteúdos relacionados. Isto ajuda o utilizador e também os motores de busca.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'Qual é a melhor prática ao escrever para a web?',
    opts: [
      'Frases curtas, parágrafos breves e informação essencial em primeiro lugar',
      'Parágrafos longos e densos',
      'Muito texto em maiúsculas',
      'Evitar títulos'
    ],
    ans: 0,
    hint: 'As pessoas leem na diagonal, à procura do essencial.',
    why: 'Na web lê-se de forma rápida e fragmentada. Frases curtas, subtítulos e o essencial no início tornam o conteúdo mais fácil de apreender.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [3],
    q: 'O texto que aparece como ligação e descreve o destino chama-se texto de ______.',
    accept: ['âncora', 'ancora', 'link'],
    why: 'O texto de âncora descreve para onde a ligação leva. Deve ser descritivo ("Ver preços") em vez de genérico ("clique aqui"), tanto por clareza como por acessibilidade.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [4],
    q: 'Quais destes cuidados melhoram a utilização de imagens e vídeos?',
    opts: [
      'Comprimir as imagens para não pesar a página',
      'Escrever texto alternativo descritivo',
      'Usar nomes de ficheiro com sentido',
      'Carregar vídeos enormes na página inicial'
    ],
    ansMulti: [0, 1, 2],
    why: 'Comprimir imagens, escrever alt descritivo e dar nomes claros aos ficheiros melhora desempenho, acessibilidade e indexação. Vídeos enormes tornam o site lento e afastam visitantes.'
  },
  {
    t: 'single',
    d: 3,
    topics: [5],
    q: 'Qual é a vantagem de agendar a publicação de conteúdos?',
    opts: [
      'Manter um fluxo regular de novidades sem trabalho manual diário',
      'Aumentar o tamanho dos ficheiros',
      'Reduzir a segurança',
      'Eliminar a necessidade de revisão'
    ],
    ans: 0,
    why: 'O agendamento permite preparar conteúdos com antecedência e publicá-los automaticamente, mantendo o site ativo e relevante com menos esforço.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'O que é otimização para motores de busca (SEO)?',
    opts: [
      'O conjunto de práticas que ajuda o conteúdo a ser encontrado nas pesquisas',
      'Um tipo de publicidade paga',
      'Uma linguagem de programação',
      'Um formato de imagem'
    ],
    ans: 0,
    hint: 'Pensa em como um site chega às primeiras posições do Google.',
    why: 'O SEO reúne práticas técnicas e de conteúdo (títulos, estrutura, palavras-chave, velocidade, ligações) que ajudam o site a aparecer melhor nos resultados de pesquisa.'
  },
  {
    t: 'code',
    d: 3,
    topics: [6],
    q: 'Para que serve esta etiqueta no cabeçalho de uma página HTML?',
    code: '<title>Curso de Fotografia para Iniciantes</title>',
    opts: [
      'Define o título que aparece no separador do browser e nos resultados de pesquisa',
      'Cria um botão',
      'Insere uma imagem',
      'Liga a base de dados'
    ],
    ans: 0,
    why: 'O elemento title define o título da página, visível no separador do browser e, tipicamente, como título nos resultados de pesquisa. É um dos fatores de SEO mais básicos.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [7],
    q: 'Quais destas práticas tornam os conteúdos mais acessíveis?',
    opts: [
      'Usar títulos hierarquizados corretamente',
      'Descrever imagens com texto alternativo',
      'Escrever em linguagem clara e simples',
      'Depender apenas da cor para transmitir informação'
    ],
    ansMulti: [0, 1, 2],
    why: 'Títulos corretos, alt text e linguagem clara ajudam quem usa leitores de ecrã e todos os leitores. Depender só da cor exclui muitas pessoas.'
  },
  {
    t: 'order',
    d: 3,
    topics: [8],
    q: 'Ordena um ciclo de manutenção de um site.',
    items: [
      'Verificar ligações e conteúdos desatualizados',
      'Atualizar o sistema e as extensões',
      'Fazer cópias de segurança',
      'Revisar o que precisa de ser melhorado'
    ],
    why: 'A manutenção regular verifica ligações, atualiza o sistema, guarda cópias de segurança e revê melhorias. Atualizar sem copiar primeiro é arriscado.'
  },
  {
    t: 'single',
    d: 3,
    topics: [9],
    q: 'Para que servem as ferramentas de análise (analytics) na gestão de conteúdos?',
    opts: [
      'Mostram o que os visitantes leem e como navegam, orientando melhorias',
      'Aumentam automaticamente os visitantes',
      'Criam imagens',
      'Compilam o código'
    ],
    ans: 0,
    why: 'As ferramentas de análise mostram páginas mais vistas, tempo de permanência e origem do tráfego. Com esses dados, decide-se o que melhorar e criar a seguir.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [9],
    q: 'Publicar conteúdo e nunca o rever tende a piorar a experiência ao longo do tempo.',
    ansBool: true,
    why: 'Verdadeiro. Conteúdos desatualizados, ligações quebradas e informação errada afastam os visitantes. A revisão periódica mantém o site credível e útil.'
  }
]
