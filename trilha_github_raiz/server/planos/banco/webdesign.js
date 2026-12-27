export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'O que significa desenhar a experiência de utilizador (UX)?',
    opts: [
      'Desenhar como a pessoa se sente e se orienta ao usar o produto',
      'Escolher apenas as cores do site',
      'Escrever o código do servidor',
      'Configurar a base de dados'
    ],
    ans: 0,
    hint: 'UX é sobre a experiência, não apenas sobre a aparência.',
    why: 'A experiência de utilizador engloba todo o percurso: perceber o objetivo, encontrar o que precisa e concluir a tarefa sem frustração. É mais ampla do que o aspeto visual.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [0],
    q: 'A interface (UI) é a parte visível com que o utilizador interage, enquanto a experiência (UX) é o percurso completo.',
    ansBool: true,
    why: 'Verdadeiro. A UI é a superfície (botões, cores, tipografia); a UX é a jornada e a sensação de usar o produto de ponta a ponta.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [1],
    q: 'Quais destes são princípios de design visual úteis para criar interfaces claras?',
    opts: [
      'Hierarquia: o mais importante deve destacar-se',
      'Contraste para separar elementos diferentes',
      'Alinhamento consistente dos elementos',
      'Usar o máximo de cores e tipos de letra possível'
    ],
    ansMulti: [0, 1, 2],
    why: 'Hierarquia, contraste e alinhamento guiam o olhar e criam ordem. Exagerar em cores e tipos de letra gera ruído visual e dificulta a compreensão.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'Qual é a regra prática para garantir bom contraste de texto?',
    opts: [
      'Garantir uma diferença clara entre a cor do texto e do fundo',
      'Usar sempre cinzento claro sobre branco',
      'Usar texto muito pequeno para caber mais',
      'Evitar qualquer cor'
    ],
    ans: 0,
    hint: 'Pensa na legibilidade para quem tem pouca visão.',
    why: 'Bom contraste entre texto e fundo é essencial para a legibilidade, sobretudo para pessoas com baixa visão. Existem rácios mínimos recomendados pelas normas de acessibilidade.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [2],
    q: 'O espaço entre linhas de texto chama-se entrelinha ou ______.',
    accept: ['leading', 'line-height', 'altura de linha'],
    why: 'A entrelinha (line-height) controla o espaço vertical entre linhas. Uma entrelinha adequada melhora muito a legibilidade de blocos de texto.'
  },
  {
    t: 'order',
    d: 3,
    topics: [3],
    q: 'Ordena as fases de uma pesquisa com utilizadores.',
    items: [
      'Definir o objetivo e as perguntas da pesquisa',
      'Recrutar participantes representativos',
      'Observar ou entrevistar e registar o que acontece',
      'Analisar os resultados e retirar conclusões'
    ],
    why: 'Uma pesquisa só é útil se tiver um objetivo claro, participantes adequados, recolha sistemática e análise. Sem estas fases, os dados não orientam decisões.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Para que serve uma persona no processo de design?',
    opts: [
      'Representar um tipo de utilizador com objetivos e necessidades concretas',
      'Escolher a paleta de cores',
      'Testar a base de dados',
      'Definir o servidor'
    ],
    ans: 0,
    why: 'Uma persona é um retrato representativo de um grupo de utilizadores. Ajuda a equipa a tomar decisões de design centradas em pessoas reais, em vez de em suposições.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [4],
    q: 'Um cenário descreve a situação em que o utilizador procura resolver um objetivo com o produto.',
    ansBool: true,
    why: 'Verdadeiro. O cenário contextualiza a persona numa situação real de uso, o que ajuda a desenhar fluxos que façam sentido para esse contexto.'
  },
  {
    t: 'single',
    d: 3,
    topics: [5],
    q: 'O que é a arquitetura de informação?',
    opts: [
      'A forma como os conteúdos e funcionalidades estão organizados e ligados',
      'A escolha do servidor',
      'O código CSS',
      'A base de dados'
    ],
    ans: 0,
    hint: 'Pensa em como um site está organizado para se encontrar as coisas.',
    why: 'A arquitetura de informação organiza conteúdos e funcionalidades em estruturas (menus, categorias, hierarquias) para que os utilizadores encontrem o que procuram sem esforço.'
  },
  {
    t: 'order',
    d: 3,
    topics: [6],
    q: 'Ordena a passagem do esboço à validação de uma interface.',
    items: [
      'Esboçar wireframes de baixa fidelidade',
      'Construir um protótipo navegável',
      'Testar o protótipo com utilizadores',
      'Refinar o desenho com base no feedback'
    ],
    why: 'Começar em baixa fidelidade é barato e rápido de alterar. Só depois se investe num protótipo mais realista, que se testa e refina. Testar cedo evita corrigir erros caros mais tarde.'
  },
  {
    t: 'single',
    d: 2,
    topics: [7],
    q: 'O que é um sistema de design (design system)?',
    opts: [
      'Um conjunto de componentes e regras reutilizáveis para manter a coerência',
      'Um programa para compilar código',
      'Uma base de dados de imagens',
      'Um tipo de servidor'
    ],
    ans: 0,
    why: 'Um sistema de design reúne componentes (botões, campos, cores, espaçamentos) e regras de uso. Garante coerência visual e acelera o trabalho da equipa.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destas práticas tornam uma interface mais acessível?',
    opts: [
      'Texto alternativo nas imagens',
      'Navegação por teclado e foco visível',
      'Contraste suficiente entre texto e fundo',
      'Usar a cor como único indicador de informação'
    ],
    ansMulti: [0, 1, 2],
    why: 'Alt text, navegação por teclado e contraste tornam a interface utilizável por mais pessoas. Usar a cor como única informação exclui quem não a distingue.'
  },
  {
    t: 'single',
    d: 3,
    topics: [9],
    q: 'Qual é o principal objetivo de um teste de usabilidade?',
    opts: [
      'Descobrir onde os utilizadores reais têm dificuldade ao usar o produto',
      'Provar que o design está perfeito',
      'Escolher as cores finais',
      'Medir a velocidade do servidor'
    ],
    ans: 0,
    hint: 'O objetivo é aprender, não confirmar que está tudo bem.',
    why: 'Um teste de usabilidade observa pessoas reais a cumprir tarefas para descobrir obstáculos. O objetivo é encontrar problemas, não validar o que já se fez.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [10],
    q: 'Tomar decisões de design com base em dados de uso é mais fiável do que decidir apenas por opinião pessoal.',
    ansBool: true,
    why: 'Verdadeiro. Dados de uso e testes mostram o que realmente acontece, ao contrário das opiniões. Decidir com evidência leva a melhores resultados.'
  },
  {
    t: 'single',
    d: 3,
    topics: [10],
    q: 'Depois de lançar uma interface, porque é importante continuar a iterar?',
    opts: [
      'Porque o uso real revela problemas e oportunidades que orientam melhorias',
      'Porque o design nunca está terminado por definição',
      'Porque é obrigatório por lei',
      'Porque o servidor exige'
    ],
    ans: 0,
    why: 'O lançamento é o início da aprendizagem: métricas e feedback revelam o que funciona. Iterar com base nesses dados melhora continuamente o produto.'
  }
]
