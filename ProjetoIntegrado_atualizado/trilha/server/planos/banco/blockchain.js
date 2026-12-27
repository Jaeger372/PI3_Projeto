export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'Qual é uma propriedade essencial de uma função de hash criptográfica?',
    opts: [
      'Ser resistente a colisões e irreversível',
      'Ser reversível para recuperar a entrada',
      'Produzir sempre o mesmo tamanho do ficheiro de entrada',
      'Ser lenta por natureza'
    ],
    ans: 0,
    hint: 'Não deve ser possível voltar atrás nem encontrar duas entradas com o mesmo resumo.',
    why: 'Uma boa função de hash é determinística, rápida, irreversível e resistente a colisões. Qualquer alteração na entrada muda completamente o resumo, o que garante a integridade dos dados.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [1],
    q: 'Cada bloco de uma cadeia inclui o hash do bloco anterior.',
    ansBool: true,
    why: 'Verdadeiro. Este encadeamento torna a alteração de um bloco antigo detetável, porque mudaria todos os hashes seguintes. É a base da imutabilidade da cadeia.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'Qual é a diferença entre prova de trabalho e prova de participação?',
    opts: [
      'A prova de trabalho exige poder computacional; a de participação escolhe validadores pela sua participação',
      'São exatamente a mesma coisa',
      'A prova de participação não usa validação',
      'A prova de trabalho não tem custos'
    ],
    ans: 0,
    hint: 'Uma gasta energia; a outra baseia-se na quantidade de moedas em jogo.',
    why: 'A prova de trabalho consome poder computacional para propor blocos; a prova de participação seleciona validadores proporcionalmente ao que apostam. O objetivo comum é chegar a consenso sem autoridade central.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [4],
    q: 'Quais destas afirmações sobre chaves e carteiras são corretas?',
    opts: [
      'A chave privada assina as transações',
      'A chave pública deriva da chave privada',
      'O endereço deriva da chave pública',
      'A chave pública permite gastar os fundos de outra pessoa'
    ],
    ansMulti: [0, 1, 2],
    why: 'A chave privada controla os fundos e assina transações; a pública e o endereço derivam dela. Conhecer a chave pública de alguém não permite gastar os seus fundos — só a privada o faz.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Porque é que uma vulnerabilidade num contrato inteligente é particularmente perigosa?',
    opts: [
      'Porque, uma vez publicado, o código é imutável e pode ser explorado por qualquer pessoa',
      'Porque os contratos não podem ser auditados',
      'Porque não usam criptografia',
      'Porque só funcionam offline'
    ],
    ans: 0,
    why: 'Os contratos são imutáveis depois de publicados, pelo que corrigir um erro exige mecanismos especiais. Uma falha pode ser explorada publicamente e causar perdas irreversíveis.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [1],
    q: 'O agrupamento de transações que contém o hash do bloco anterior chama-se ______.',
    accept: ['bloco', 'block', 'blocos'],
    why: 'Cada bloco agrupa transações e contém o hash do anterior, formando uma cadeia. Alterar um bloco antigo quebraria toda a sequência seguinte.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'O que significa descentralização num registo distribuído?',
    opts: [
      'Muitos nós mantêm cópias do registo, sem um servidor central que o controle',
      'Um único servidor guarda todos os dados',
      'O registo só existe num computador',
      'Os dados são guardados em papel'
    ],
    ans: 0,
    why: 'Na descentralização, muitos nós mantêm e validam cópias do registo, eliminando pontos únicos de falha e de controlo. Em troca, a coordenação e o consenso tornam-se mais complexos.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destes são riscos frequentes em contratos inteligentes?',
    opts: [
      'Ataques de reentrância',
      'Erros de controlo de acesso',
      'Oráculos de preços manipulados',
      'A compressão de imagens'
    ],
    ansMulti: [0, 1, 2],
    why: 'A reentrância, os erros de permissões e os oráculos manipulados são riscos conhecidos em contratos. A compressão de imagens não tem relação com a segurança de contratos.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [9],
    q: 'Quando existe confiança entre as partes e um dono claro dos dados, uma base de dados tradicional costuma ser mais simples e eficiente do que uma blockchain.',
    ansBool: true,
    why: 'Verdadeiro. A blockchain acrescenta valor sobretudo quando se precisa de um registo sem autoridade central. Se há confiança e um responsável pelos dados, uma base de dados tradicional é mais rápida e barata.'
  },
  {
    t: 'single',
    d: 3,
    topics: [6],
    q: 'Qual é uma limitação prática das cadeias públicas atuais?',
    opts: [
      'São lentas e caras por transação em comparação com bases de dados tradicionais',
      'Não permitem transações',
      'Não usam criptografia',
      'Só funcionam dentro de uma empresa'
    ],
    ans: 0,
    why: 'O consenso distribuído e a redundância tornam as cadeias públicas lentas e caras por transação. Camadas secundárias e otimizações procuram melhorar a escalabilidade.'
  },
  {
    t: 'order',
    d: 3,
    topics: [1],
    q: 'Ordena o que acontece quando um bloco antigo é alterado.',
    items: [
      'O conteúdo do bloco muda',
      'O hash desse bloco muda',
      'O hash deixa de corresponder ao registado no bloco seguinte',
      'Os nós rejeitam a cadeia adulterada'
    ],
    why: 'Alterar um bloco muda o seu hash, que deixa de coincidir com o guardado no bloco seguinte. Como cada nó verifica a cadeia, a adulteração é rejeitada — é isto que garante a integridade.'
  },
  {
    t: 'single',
    d: 2,
    topics: [7],
    q: 'Qual destes é um caso de uso legítimo da tecnologia de registo distribuído?',
    opts: [
      'Registar a proveniência de um produto ao longo da cadeia de abastecimento',
      'Guardar as fotografias pessoais de um utilizador',
      'Substituir a memória RAM de um computador',
      'Acelerar a renderização de gráficos'
    ],
    ans: 0,
    why: 'Registos de proveniência e rastreabilidade beneficiam de um registo imutável e verificável por vários intervenientes. Guardar ficheiros pessoais ou substituir hardware não são casos de uso adequados.'
  },
  {
    t: 'code',
    d: 3,
    topics: [0],
    q: 'O que ilustra este código?',
    code: 'const hash = (s) => {\n  let h = 2166136261\n  for (let i = 0; i < s.length; i++) {\n    h ^= s.charCodeAt(i)\n    h = Math.imul(h, 16777619)\n  }\n  return (h >>> 0).toString(16)\n}\nhash("bloco-1") !== hash("bloco-2")',
    opts: [
      'Que entradas diferentes produzem resumos diferentes (efeito avalanche)',
      'Que o hash é reversível',
      'Que o hash guarda a entrada',
      'Que o hash é sempre igual'
    ],
    ans: 0,
    hint: 'Repara que muda apenas o conteúdo de entrada.',
    why: 'Duas entradas diferentes produzem resumos diferentes. Nas funções criptográficas, mesmo uma pequena alteração muda drasticamente o resultado — o chamado efeito avalanche, essencial para detetar adulterações.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destes são mecanismos de consenso usados em redes distribuídas?',
    opts: [
      'Prova de trabalho',
      'Prova de participação',
      'Algoritmos de tolerância a falhas bizantinas',
      'Compressão de ficheiros ZIP'
    ],
    ansMulti: [0, 1, 2],
    why: 'Prova de trabalho, prova de participação e algoritmos de tolerância a falhas bizantinas alcançam consenso sem autoridade central. A compressão ZIP não tem relação com consenso.'
  }
]
