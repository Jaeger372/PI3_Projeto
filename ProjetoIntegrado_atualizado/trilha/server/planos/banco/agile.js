export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'Segundo o manifesto ágil, o que se valoriza acima de processos e ferramentas?',
    opts: [
      'Indivíduos e interações',
      'Documentação extensa',
      'Contratos rígidos',
      'Planeamento detalhado a longo prazo'
    ],
    ans: 0,
    hint: 'A primeira linha do manifesto começa por pessoas.',
    why: 'O manifesto ágil valoriza indivíduos e interações, software a funcionar, colaboração com o cliente e resposta à mudança. Isto não elimina os itens da direita, apenas lhes dá menos peso quando há conflito.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [2],
    q: 'No Scrum, o Product Owner é responsável por maximizar o valor do produto e gerir o backlog.',
    ansBool: true,
    why: 'Verdadeiro. O Product Owner define e prioriza o que traz mais valor, enquanto o Scrum Master facilita o processo e a equipa de desenvolvimento constrói o incremento.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'O que caracteriza uma boa história de utilizador?',
    opts: [
      'Descreve uma necessidade na perspetiva do utilizador e tem critérios de aceitação claros',
      'Especifica a implementação técnica ao detalhe',
      'Não tem critérios de aceitação',
      'É tão grande que dura várias sprints'
    ],
    ans: 0,
    why: 'Uma história de utilizador foca a necessidade e o valor para o utilizador, com critérios de aceitação que definem quando está concluída. Histórias pequenas e claras são mais fáceis de estimar e entregar.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [2],
    q: 'Quais destes são eventos do Scrum?',
    opts: [
      'A reunião diária (Daily)',
      'A revisão da sprint (Sprint Review)',
      'A retrospectiva (Retrospective)',
      'A auditoria externa anual'
    ],
    ansMulti: [0, 1, 2],
    why: 'A Daily, a Sprint Review e a Retrospective fazem parte do ciclo Scrum, a par do refinamento do backlog e do planeamento. Uma auditoria externa anual não é um evento Scrum.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Qual é o propósito de limitar o trabalho em curso (WIP) no Kanban?',
    opts: [
      'Reduzir mudanças de contexto e melhorar o fluxo de entrega',
      'Aumentar o número de tarefas iniciadas',
      'Eliminar a necessidade de testes',
      'Definir os salários da equipa'
    ],
    ans: 0,
    hint: 'Pensa no efeito de fazer demasiadas coisas ao mesmo tempo.',
    why: 'Limitar o WIP reduz a sobrecarga e as mudanças de contexto, o que acelera a conclusão das tarefas e melhora o fluxo. Mede-se o tempo de ciclo e o débito.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [8],
    q: 'A reunião no fim de cada sprint onde a equipa reflete sobre o processo e escolhe melhorias chama-se ______.',
    accept: ['retrospectiva', 'retrospective', 'retro'],
    why: 'A retrospectiva identifica o que correu bem e o que pode melhorar. Escolher uma ou duas ações concretas e verificá-las na sprint seguinte é o que transforma a equipa.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Porque se usam pontos de história em vez de horas nas estimativas ágeis?',
    opts: [
      'Porque medem a complexidade relativa e evitam falsas precisões',
      'Porque as horas não existem',
      'Porque são mais fáceis de calcular',
      'Porque substituem os testes'
    ],
    ans: 0,
    why: 'A estimativa relativa com pontos compara a complexidade entre itens e evita a ilusão de precisão das horas. A velocidade da equipa, em pontos por sprint, ajuda a planear.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [7],
    q: 'Quais destas métricas ajudam a acompanhar o processo ágil?',
    opts: [
      'Velocidade (pontos concluídos por sprint)',
      'Gráfico de burndown',
      'Tempo de ciclo',
      'Número de linhas de código escritas por pessoa'
    ],
    ansMulti: [0, 1, 2],
    why: 'Velocidade, burndown e tempo de ciclo ajudam a prever e a melhorar o fluxo. Medir linhas de código por pessoa incentiva comportamentos errados e não mede valor.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [7],
    q: 'As métricas ágeis devem servir para melhorar o processo e não para avaliar individualmente as pessoas.',
    ansBool: true,
    why: 'Verdadeiro. Quando as métricas se tornam instrumentos de avaliação individual, as pessoas otimizam os números em vez do valor, distorcendo o processo. Servem para melhorar o sistema como um todo.'
  },
  {
    t: 'single',
    d: 3,
    topics: [9],
    q: 'Como se deve aplicar o ágil em contextos regulados ou com prazos fixos?',
    opts: [
      'Adaptando as práticas ao contexto, mantendo os princípios de entregar valor e aprender depressa',
      'Aplicando todos os rituais de forma rígida',
      'Abandonando o ágil por completo',
      'Eliminando os testes para cumprir prazos'
    ],
    ans: 0,
    why: 'O ágil adapta-se ao contexto. Em ambientes regulados combina-se com práticas formais, mas mantêm-se os princípios: entregar valor, obter feedback e ajustar. Cumprir rituais sem propósito é o oposto do ágil.'
  },
  {
    t: 'order',
    d: 3,
    topics: [2],
    q: 'Ordena os eventos de uma sprint de Scrum.',
    items: [
      'Planeamento da sprint',
      'Reuniões diárias',
      'Revisão da sprint com os interessados',
      'Retrospectiva da equipa'
    ],
    why: 'A sprint começa com o planeamento, prossegue com as reuniões diárias, termina com a revisão para os interessados e a retrospectiva para a equipa melhorar o processo.'
  },
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'Porque os métodos ágeis entregam software em incrementos curtos?',
    opts: [
      'Para obter feedback cedo e reduzir o risco de construir a coisa errada',
      'Para evitar escrever testes',
      'Para não precisar de requisitos',
      'Para trabalhar sem equipa'
    ],
    ans: 0,
    why: 'Entregas frequentes permitem validar com os utilizadores e ajustar antes de investir demasiado. Reduz-se o risco e aumenta-se a capacidade de responder à mudança.'
  },
  {
    t: 'code',
    d: 3,
    topics: [7],
    q: 'Com esta velocidade, quantas sprints são necessárias, no mínimo, para concluir o backlog?',
    code: 'const backlog = 84\nconst velocidade = 21\nconst sprints = Math.ceil(backlog / velocidade)',
    opts: ['4', '3', '5', '84'],
    ans: 0,
    hint: 'Divide o backlog pela velocidade e arredonda para cima.',
    why: '84 dividido por 21 dá exatamente 4. O arredondamento para cima garante que nunca se subestima o número de sprints quando a divisão não é exata.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [6],
    q: 'Quais destas são boas práticas na reunião diária?',
    opts: [
      'Manter a duração curta e focada',
      'Partilhar bloqueios para a equipa ajudar',
      'Resolver problemas técnicos longos durante a reunião',
      'Sincronizar o progresso em torno do objetivo da sprint'
    ],
    ansMulti: [0, 1, 3],
    why: 'A reunião diária é curta e serve para sincronizar e revelar bloqueios. Discutir problemas técnicos longos deve ser feito à parte, com quem interessa, para não transformar a daily numa reunião de trabalho.'
  }
]
