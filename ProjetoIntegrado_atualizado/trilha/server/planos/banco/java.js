export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'Porque é que o código Java é considerado portável?',
    opts: [
      'Porque compila para bytecode executado pela máquina virtual Java',
      'Porque só corre em Windows',
      'Porque é interpretado linha a linha',
      'Porque é escrito em HTML'
    ],
    ans: 0,
    hint: 'A máquina virtual abstrai o sistema operativo.',
    why: 'O compilador Java gera bytecode, não código de máquina. A JVM executa esse bytecode em qualquer plataforma, o que dá o lema "escreve uma vez, corre em qualquer lado".'
  },
  {
    t: 'bool',
    d: 1,
    topics: [1],
    q: 'Em Java, os tipos primitivos como int e double são tipos de valor, não objetos.',
    ansBool: true,
    why: 'Verdadeiro. Os tipos primitivos guardam o valor diretamente, enquanto os seus invólucros (Integer, Double) são objetos. O autoboxing converte automaticamente entre os dois.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Qual é a diferença entre == e equals() em Java?',
    opts: [
      '== compara referências; equals() compara o conteúdo dos objetos',
      'São idênticos para todos os tipos',
      '== compara conteúdo e equals() compara referências',
      'equals() só funciona com números'
    ],
    ans: 0,
    hint: 'Pensa em identidade versus igualdade de valor.',
    why: 'O operador == compara referências (se apontam para o mesmo objeto). O equals() compara o conteúdo, desde que a classe o implemente. Esta distinção é uma fonte clássica de bugs.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas implementações fazem parte do framework de coleções Java?',
    opts: [
      'ArrayList',
      'HashMap',
      'HashSet',
      'ArrayListMap'
    ],
    ansMulti: [0, 1, 2],
    why: 'ArrayList (lista), HashMap (mapa) e HashSet (conjunto) são implementações padrão. "ArrayListMap" não existe; seria uma confusão entre ArrayList e HashMap.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Porque se deve usar StringBuilder em vez de concatenar strings num ciclo?',
    opts: [
      'Porque as strings são imutáveis e a concatenação repetida cria muitos objetos temporários',
      'Porque o StringBuilder comprime o texto',
      'Porque o operador + não funciona em Java',
      'Porque o StringBuilder altera a string original'
    ],
    ans: 0,
    why: 'As strings são imutáveis: cada concatenação cria uma nova string. Num ciclo, isto gera muitos objetos e pressão no coletor de lixo. O StringBuilder modifica um buffer interno, evitando esse desperdício.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [4],
    q: 'As exceções que o compilador obriga a tratar ou declarar chamam-se exceções ______.',
    accept: ['verificadas', 'checked', 'verificada', 'checadas'],
    why: 'As exceções verificadas (checked) obrigam o programador a tratá-las ou a declará-las com throws. As não verificadas (runtime) indicam erros de programação e não são obrigatórias de tratar.'
  },
  {
    t: 'code',
    d: 2,
    topics: [1],
    q: 'O que imprime este código?',
    code: 'int x = 5;\nint y = x++;\nSystem.out.println(x + " " + y);',
    opts: ['6 5', '5 5', '6 6', '5 6'],
    ans: 0,
    hint: 'O operador pós-incremento devolve o valor antes de incrementar.',
    why: 'x++ devolve o valor atual (5) para y e só depois incrementa x para 6. Por isso imprime "6 5". O pré-incremento ++x faria o contrário.'
  },
  {
    t: 'single',
    d: 3,
    topics: [6],
    q: 'Qual destas estruturas reduz a necessidade de sincronização manual em Java?',
    opts: [
      'Coleções concorrentes e variáveis atómicas',
      'Arrays primitivos partilhados',
      'Campos estáticos públicos',
      'Strings globais'
    ],
    ans: 0,
    why: 'As coleções concorrentes (ConcurrentHashMap) e as variáveis atómicas (AtomicInteger) oferecem operações seguras em ambiente concorrente, evitando o uso explícito de locks e reduzindo condições de corrida.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [7],
    q: 'Quais destas operações pertencem à API de streams em Java?',
    opts: [
      'map',
      'filter',
      'reduce',
      'commit'
    ],
    ansMulti: [0, 1, 2],
    why: 'map, filter e reduce são operações de stream que processam coleções de forma declarativa. "commit" pertence ao mundo das bases de dados e do controlo de versões, não aos streams.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'Qual é a diferença entre uma interface e uma classe abstrata em Java?',
    opts: [
      'Uma classe pode implementar várias interfaces mas herdar apenas uma classe abstrata',
      'Não há diferença prática',
      'As interfaces não podem ter métodos',
      'As classes abstratas não podem ter campos'
    ],
    ans: 0,
    why: 'Java permite implementar múltiplas interfaces, mas herança simples de classes. As interfaces definem contratos; as classes abstratas combinam contrato e implementação parcial, podendo ter estado.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [6],
    q: 'Uma condição de corrida ocorre quando várias threads acedem e alteram dados partilhados sem sincronização adequada.',
    ansBool: true,
    why: 'Verdadeiro. Sem sincronização, a ordem das operações é imprevisível e o resultado pode ser incorreto. Sincronização, locks e estruturas concorrentes resolvem este problema, com custo de desempenho.'
  },
  {
    t: 'order',
    d: 3,
    topics: [8],
    q: 'Ordena as etapas típicas de um build com Maven ou Gradle.',
    items: [
      'Resolver e descarregar dependências',
      'Compilar o código-fonte',
      'Executar os testes',
      'Empacotar o artefacto final'
    ],
    why: 'O processo resolve dependências, compila, corre os testes e empacota. Automatizar esta sequência garante reprodutibilidade e deteta problemas cedo.'
  },
  {
    t: 'single',
    d: 3,
    topics: [9],
    q: 'Qual é o papel da injeção de dependências no Spring?',
    opts: [
      'Fornecer as dependências de um componente em vez de este as criar diretamente',
      'Compilar o código para bytecode',
      'Substituir a JVM',
      'Gerir a base de dados'
    ],
    ans: 0,
    why: 'A injeção de dependências entrega os objetos necessários a cada componente, reduzindo o acoplamento e facilitando testes. O Spring gere o ciclo de vida e a ligação entre componentes.'
  },
  {
    t: 'code',
    d: 3,
    topics: [3],
    q: 'O que devolve este código?',
    code: 'Map<String, Integer> m = new HashMap<>();\nm.put("a", 1);\nm.put("a", 2);\nreturn m.size();',
    opts: ['1', '2', '0', 'Dá erro'],
    ans: 0,
    hint: 'As chaves de um mapa são únicas.',
    why: 'Num HashMap as chaves são únicas: inserir de novo a chave "a" substitui o valor anterior. O mapa continua a ter apenas uma entrada, logo size() é 1.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas afirmações sobre genéricos em Java são corretas?',
    opts: [
      'Dão segurança de tipos em tempo de compilação',
      'Evitam a necessidade de conversões explícitas',
      'Funcionam com tipos primitivos diretamente (List<int>)',
      'Permitem reutilizar código com vários tipos'
    ],
    ansMulti: [0, 1, 3],
    why: 'Os genéricos garantem tipo em compilação, evitam casts e permitem reutilização. Não aceitam tipos primitivos diretamente: List<int> não compila; usa-se List<Integer>.'
  }
]
