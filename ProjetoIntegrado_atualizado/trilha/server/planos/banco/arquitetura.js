export default [
  {
    t: 'single',
    d: 1,
    topics: [2],
    q: 'O que significa baixo acoplamento entre módulos?',
    opts: [
      'Os módulos dependem pouco uns dos outros',
      'O código é mais lento a executar',
      'Não existem testes',
      'Tudo está numa única função'
    ],
    ans: 0,
    hint: 'Pensa em quanto um módulo precisa de saber sobre os outros.',
    why: 'Baixo acoplamento significa dependências reduzidas entre módulos, o que facilita alterar, testar e substituir partes sem afetar o resto. É um dos objetivos centrais do bom design.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [2],
    q: 'Alta coesão significa que cada módulo agrupa responsabilidades relacionadas entre si.',
    ansBool: true,
    why: 'Verdadeiro. Alta coesão significa que o que está junto pertence realmente junto. Combinada com baixo acoplamento, produz código mais fácil de entender e manter.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'Qual princípio SOLID defende que uma classe deve ter uma única razão para mudar?',
    opts: [
      'Princípio da responsabilidade única',
      'Princípio aberto-fechado',
      'Princípio da substituição de Liskov',
      'Princípio da inversão de dependências'
    ],
    ans: 0,
    hint: 'O próprio nome do princípio indica o foco.',
    why: 'O princípio da responsabilidade única (S de SOLID) diz que uma classe deve ter uma única responsabilidade e, por isso, uma única razão para mudar. Isto reduz o impacto das alterações.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [4],
    q: 'Quais destes são padrões de desenho clássicos?',
    opts: [
      'Observador (Observer)',
      'Fábrica (Factory)',
      'Estratégia (Strategy)',
      'Recursão infinita'
    ],
    ansMulti: [0, 1, 2],
    why: 'Observador, Fábrica e Estratégia são padrões de desenho que resolvem problemas recorrentes. A recursão infinita é um erro de programação, não um padrão de desenho.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Na arquitetura em camadas, qual é a regra de dependência típica?',
    opts: [
      'As camadas de cima dependem das de baixo, nunca o contrário',
      'Todas as camadas dependem umas das outras livremente',
      'A base de dados depende da interface',
      'Não há camadas'
    ],
    ans: 0,
    hint: 'Pensa em quem pode conhecer quem.',
    why: 'As camadas de cima (apresentação) dependem das de baixo (serviço, repositório), nunca o inverso. Isto isola a lógica de negócio dos detalhes técnicos e permite substituir a base de dados sem tocar na interface.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [8],
    q: 'Melhorar a estrutura interna do código sem alterar o seu comportamento observável chama-se ______.',
    accept: ['refatoracao', 'refatoração', 'refactoring', 'refatorar'],
    why: 'A refatoração melhora a estrutura interna sem mudar o comportamento, feita em passos pequenos e protegida por testes. Praticada regularmente, evita que a dívida técnica se acumule.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'Qual é a principal vantagem de um monólito bem estruturado em relação aos microserviços no início de um projeto?',
    opts: [
      'Menor complexidade operacional e de rede, permitindo evoluir mais depressa',
      'Escala automaticamente para milhões de utilizadores',
      'Não precisa de testes',
      'Não tem acoplamento'
    ],
    ans: 0,
    why: 'Um monólito bem estruturado evita a complexidade de rede, consistência e operação dos microserviços. Muitas equipas começam por um monólito e extraem serviços quando faz sentido.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [6],
    q: 'Quais destes custos adicionais os microserviços introduzem?',
    opts: [
      'Complexidade de comunicação pela rede',
      'Desafios de consistência de dados entre serviços',
      'Necessidade de observabilidade e monitorização mais elaborada',
      'Eliminação da necessidade de testes'
    ],
    ansMulti: [0, 1, 2],
    why: 'Os microserviços trazem complexidade de rede, consistência distribuída e observabilidade. Não eliminam testes — pelo contrário, exigem mais testes de integração e de contrato.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [9],
    q: 'Alguma dívida técnica é aceitável e deliberada quando acelera a entrega e é paga mais tarde.',
    ansBool: true,
    why: 'Verdadeiro. Alguma dívida técnica pode ser uma decisão consciente para ganhar velocidade. O problema é a dívida que se acumula sem controlo, tornando cada alteração mais lenta e arriscada.'
  },
  {
    t: 'single',
    d: 3,
    topics: [3],
    q: 'O que defende o princípio da inversão de dependências?',
    opts: [
      'Os módulos de alto nível e de baixo nível devem depender de abstrações, não de implementações',
      'Todas as classes devem herdar de uma só',
      'Nunca se devem usar interfaces',
      'As dependências devem ser globais'
    ],
    ans: 0,
    why: 'O princípio da inversão de dependências (D de SOLID) recomenda depender de abstrações, não de implementações concretas. Isto reduz o acoplamento e facilita substituir componentes e testar com mocks.'
  },
  {
    t: 'order',
    d: 3,
    topics: [8],
    q: 'Ordena um ciclo seguro de refatoração.',
    items: [
      'Garantir que existe cobertura de testes adequada',
      'Aplicar uma pequena alteração estrutural',
      'Correr os testes para confirmar que o comportamento se mantém',
      'Confirmar a alteração e repetir'
    ],
    why: 'Refatorar sem testes é arriscado. Com boa cobertura, aplicam-se mudanças pequenas, correm-se os testes e confirmam-se os passos. Este ciclo incremental evita regressões.'
  },
  {
    t: 'code',
    d: 3,
    topics: [4],
    q: 'Que padrão de desenho está representado aqui?',
    code: 'class Notificador {\n  constructor() { this.ouvintes = [] }\n  subscrever(fn) { this.ouvintes.push(fn) }\n  notificar(dados) { this.ouvintes.forEach((fn) => fn(dados)) }\n}',
    opts: [
      'Observador (Observer)',
      'Fábrica (Factory)',
      'Singleton',
      'Adaptador (Adapter)'
    ],
    ans: 0,
    hint: 'Há subscritores que são notificados quando algo acontece.',
    why: 'O padrão Observador permite que vários subscritores se registem e sejam notificados quando o sujeito muda. É a base de eventos, interfaces reativas e sistemas de notificação.'
  },
  {
    t: 'single',
    d: 2,
    topics: [7],
    q: 'O que torna uma API fácil de evoluir ao longo do tempo?',
    opts: [
      'Contratos claros e versionamento consistente',
      'Mudar os nomes dos campos sem aviso',
      'Não documentar nada',
      'Alterar o comportamento a cada versão'
    ],
    ans: 0,
    why: 'Uma API é um contrato entre sistemas. Contratos claros e versionamento consistente permitem evoluir as partes de forma independente, sem quebrar quem já consome a interface.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [1],
    q: 'Quais destas são vantagens da separação de responsabilidades?',
    opts: [
      'Facilita os testes de cada parte isoladamente',
      'Permite alterar uma parte sem afetar as outras',
      'Torna o sistema mais fácil de compreender',
      'Elimina a necessidade de documentação'
    ],
    ansMulti: [0, 1, 2],
    why: 'Separar responsabilidades melhora a testabilidade, isola alterações e torna o sistema mais compreensível. Não elimina a documentação, que continua a ser necessária para alinhar a equipa.'
  }
]
