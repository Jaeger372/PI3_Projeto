export default [
  {
    t: 'single',
    d: 1,
    q: 'Qual é o papel do JavaScript numa página web?',
    opts: [
      'Dar comportamento e interatividade',
      'Definir a estrutura do conteúdo',
      'Definir o aspeto visual',
      'Alojar a base de dados'
    ],
    ans: 0,
    why: 'O HTML dá estrutura, o CSS dá estilo e o JavaScript dá comportamento: reage a cliques, valida formulários e comunica com servidores.'
  },
  {
    t: 'multi',
    d: 1,
    q: 'Quais destas são formas válidas de declarar uma variável?',
    opts: ['let', 'const', 'var', 'def'],
    ansMulti: [0, 1, 2],
    why: 'Em JavaScript declara-se com let, const ou var. "def" pertence a outras linguagens. Na prática usa-se let para valores mutáveis e const para fixos.'
  },
  {
    t: 'single',
    d: 2,
    q: 'Qual é o resultado desta expressão?',
    code: 'console.log(typeof [])',
    opts: ["'object'", "'array'", "'list'", "'undefined'"],
    ans: 0,
    why: 'Em JavaScript os arrays são um tipo de objeto, por isso typeof [] devolve "object". Para testar arrays usa-se Array.isArray().'
  },
  {
    t: 'code',
    d: 2,
    q: 'Qual é a saída deste código?',
    code: 'const a = [1, 2, 3]\nconst b = a.map(x => x * 2)\nconsole.log(b)',
    opts: ['[2, 4, 6]', '[1, 2, 3]', '6', '[2, 4, 6, 8]'],
    ans: 0,
    hint: 'map devolve um novo array com cada elemento transformado.',
    why: 'O map percorre o array e devolve um novo array com cada elemento multiplicado por 2, sem alterar o original.'
  },
  {
    t: 'fill',
    d: 2,
    q: 'Para declarar uma variável que não pode ser reatribuída usa-se a palavra-chave ______.',
    accept: ['const'],
    why: 'A const cria uma ligação que não pode ser reatribuída. O valor pode continuar a ser mutável se for um objeto, mas a ligação não muda.'
  },
  {
    t: 'bool',
    d: 2,
    q: 'O operador === compara valor e tipo, enquanto == compara apenas o valor depois de converter tipos.',
    ansBool: true,
    why: 'Verdadeiro. === é a comparação estrita (valor e tipo) e é a recomendada. == faz coerção de tipos e causa resultados inesperados.'
  },
  {
    t: 'single',
    d: 2,
    q: 'O que faz o método filter?',
    opts: [
      'Devolve um novo array só com os elementos que passam no teste',
      'Remove os duplicados do array original',
      'Ordena o array',
      'Soma todos os elementos'
    ],
    ans: 0,
    why: 'O filter devolve um novo array com os elementos para os quais a função de teste devolveu verdadeiro. O array original não é alterado.'
  },
  {
    t: 'order',
    d: 3,
    q: 'Ordena a sequência de execução quando a página termina de carregar e o utilizador clica num botão.',
    items: [
      'O browser interpreta o HTML e o CSS',
      'O JavaScript é executado e regista os handlers de eventos',
      'O utilizador clica no botão',
      'O handler associado ao clique é chamado',
      'A função atualiza o DOM e a página muda'
    ],
    why: 'O browser constrói a página, o JavaScript registra os handlers, e só quando o evento acontece é que a função corre e altera o DOM.'
  },
  {
    t: 'single',
    d: 3,
    q: 'Qual é o resultado desta expressão?',
    code: 'console.log(0.1 + 0.2 === 0.3)',
    opts: ['false', 'true', 'undefined', 'NaN'],
    ans: 0,
    hint: 'Pensa em como os números decimais são representados.',
    why: 'Os números decimais são representados em binário e 0.1 + 0.2 dá 0.30000000000000004, por isso a comparação estrita é false. Este é um erro clássico de JavaScript.'
  },
  {
    t: 'multi',
    d: 3,
    q: 'Quais destas afirmações sobre async/await são verdadeiras?',
    opts: [
      'Permite escrever código assíncrono com aspeto síncrono',
      'await só pode ser usado dentro de uma função async',
      'Substitui completamente as promessas',
      'Facilita a leitura de código que depende de pedidos'
    ],
    ansMulti: [0, 1, 3],
    why: 'async/await é açúcar sintático sobre promessas — não as substitui, simplifica o seu uso. O await só é válido dentro de funções async.'
  },
  {
    t: 'code',
    d: 3,
    q: 'O que é impresso?',
    code: 'console.log("A")\nsetTimeout(() => console.log("B"), 0)\nconsole.log("C")',
    opts: ['A, C, B', 'A, B, C', 'B, A, C', 'C, A, B'],
    ans: 0,
    hint: 'O setTimeout, mesmo com 0 ms, vai para a fila de tarefas.',
    why: 'O código síncrono corre primeiro (A e C). O callback do setTimeout, mesmo com 0 ms, só corre depois de a pilha esvaziar. Este é o comportamento do event loop.'
  },
  {
    t: 'fill',
    d: 2,
    q: 'Para importar um valor exportado de outro ficheiro usa-se a palavra-chave ______.',
    accept: ['import'],
    why: 'Os módulos usam import e export para dividir o código em ficheiros reutilizáveis, evitando variáveis globais.'
  },
  {
    t: 'bool',
    d: 3,
    q: 'O método map altera o array original.',
    ansBool: false,
    why: 'Falso. O map devolve um novo array e deixa o original intacto. Métodos como push, pop e splice é que alteram o original.'
  },
  {
    t: 'single',
    d: 3,
    q: 'Qual é a melhor forma de tratar um erro de um pedido a uma API?',
    opts: [
      'Envolver num try/catch e verificar a resposta',
      'Ignorar o erro',
      'Repetir o pedido indefinidamente sem parar',
      'Mostrar sempre "erro" ao utilizador'
    ],
    ans: 0,
    why: 'O try/catch captura o erro sem quebrar a aplicação e permite reagir de forma controlada, como mostrar uma mensagem útil ao utilizador.'
  },
  {
    t: 'multi',
    d: 2,
    q: 'Quais destas são boas práticas de código em JavaScript?',
    opts: [
      'Usar nomes claros para variáveis e funções',
      'Preferir funções pequenas e focadas',
      'Declarar tudo em variáveis globais',
      'Ser consistente no estilo de código'
    ],
    ansMulti: [0, 1, 3],
    why: 'Nomes claros, funções pequenas e estilo consistente tornam o código legível e fácil de manter. Variáveis globais dificultam o rastreio de erros.'
  },
  {
    t: 'code',
    d: 3,
    q: 'Qual é o valor de x?',
    code: 'const obj = { a: 1, b: 2 }\nconst { a, b } = obj\nconst x = a + b',
    opts: ['3', '12', 'undefined', 'NaN'],
    ans: 0,
    why: 'A desestruturação extrai a e b do objeto, obtendo 1 e 2. A soma é 3.'
  }
]
