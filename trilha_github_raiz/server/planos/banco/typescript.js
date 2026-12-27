export default [
  {
    t: 'single',
    d: 1,
    q: 'O que acrescenta o TypeScript ao JavaScript?',
    opts: [
      'Um sistema de tipos verificado em tempo de desenvolvimento',
      'Um novo motor de base de dados',
      'Um servidor web integrado',
      'Suporte para CSS'
    ],
    ans: 0,
    why: 'O TypeScript é JavaScript com tipos. Os tipos permitem detetar erros antes de o código correr e melhoram o autocompletar do editor.'
  },
  {
    t: 'bool',
    d: 1,
    q: 'O código TypeScript é executado diretamente pelo browser, sem compilação.',
    ansBool: false,
    why: 'Falso. O TypeScript é compilado (ou transpilado) para JavaScript antes de correr, pois o browser só entende JavaScript.'
  },
  {
    t: 'single',
    d: 2,
    q: 'Qual é o tipo inferido desta variável?',
    code: 'let idade = 25',
    opts: ['number', 'string', 'any', 'boolean'],
    ans: 0,
    why: 'O TypeScript infere o tipo a partir do valor atribuído. Como 25 é um número, o tipo é number. Não é preciso anotar manualmente.'
  },
  {
    t: 'fill',
    d: 2,
    q: 'Para descrever a forma de um objeto em TypeScript usa-se uma ______.',
    accept: ['interface', 'type', 'tipo'],
    why: 'Usa-se uma interface (ou um type alias) para descrever que propriedades um objeto tem e de que tipo são.'
  },
  {
    t: 'multi',
    d: 2,
    q: 'Quais destas afirmações sobre tipos em TypeScript são verdadeiras?',
    opts: [
      'Detetam erros antes de o código correr',
      'Servem como documentação do código',
      'Tornam o programa mais lento em execução',
      'Melhoram o autocompletar do editor'
    ],
    ansMulti: [0, 1, 3],
    why: 'Os tipos existem apenas em tempo de desenvolvimento — são removidos na compilação, por isso não afetam o desempenho. Detetam erros, documentam e melhoram a experiência no editor.'
  },
  {
    t: 'single',
    d: 2,
    q: 'O que representa este tipo?',
    code: 'type Estado = "a carregar" | "sucesso" | "erro"',
    opts: [
      'Um tipo literal que só aceita um destes três valores',
      'Uma função que devolve três valores',
      'Um array com três elementos',
      'Um objeto com três propriedades'
    ],
    ans: 0,
    hint: 'O símbolo | significa "ou".',
    why: 'É um tipo de união de literais: a variável só pode assumir um dos três valores exatos, o que evita erros de escrita.'
  },
  {
    t: 'bool',
    d: 3,
    q: 'Usar o tipo any é recomendado porque mantém a segurança de tipos.',
    ansBool: false,
    why: 'Falso. O any desliga a verificação de tipos — é o oposto de segurança. Deve evitar-se e preferir tipos precisos.'
  },
  {
    t: 'single',
    d: 3,
    q: 'O que devolve esta função?',
    code: 'function primeiro<T>(lista: T[]): T {\n  return lista[0]\n}',
    opts: [
      'O primeiro elemento, mantendo o tipo da lista',
      'Sempre uma string',
      'Um array novo',
      'undefined em qualquer caso'
    ],
    ans: 0,
    hint: 'T é um parâmetro de tipo genérico.',
    why: 'Os genéricos permitem escrever código que funciona com vários tipos mantendo a segurança. A função devolve o primeiro elemento com o tipo correto da lista.'
  },
  {
    t: 'multi',
    d: 3,
    q: 'Quais destes são tipos utilitários do TypeScript?',
    opts: ['Partial', 'Pick', 'Record', 'Loop'],
    ansMulti: [0, 1, 2],
    why: 'Partial, Pick e Record transformam outros tipos e evitam duplicar definições. "Loop" não é um tipo — é um conceito de controlo de fluxo.'
  },
  {
    t: 'order',
    d: 3,
    q: 'Ordena o que acontece quando compilas um projeto TypeScript.',
    items: [
      'O TypeScript lê o ficheiro tsconfig.json',
      'Verifica os tipos de todo o código',
      'Reporta os erros de tipo encontrados',
      'Transpila o código válido para JavaScript',
      'O JavaScript resultante é executado'
    ],
    why: 'A compilação lê a configuração, verifica tipos, reporta erros e só depois transpila para JavaScript. O resultado é o que corre.'
  },
  {
    t: 'single',
    d: 3,
    q: 'Qual é a vantagem de tipar as props de um componente React?',
    opts: [
      'Evita passar a prop errada ou com o tipo errado',
      'Deixa o componente mais bonito',
      'Aumenta a velocidade do browser',
      'Substitui o CSS'
    ],
    ans: 0,
    why: 'Tipar as props garante, em tempo de desenvolvimento, que cada componente recebe exatamente os dados que espera, com os tipos corretos.'
  },
  {
    t: 'bool',
    d: 2,
    q: 'O ficheiro tsconfig.json define as opções de compilação do projeto TypeScript.',
    ansBool: true,
    why: 'Verdadeiro. O tsconfig.json controla como o TypeScript compila o projeto: nível de JavaScript de destino, verificação estrita, pastas, entre outras opções.'
  },
  {
    t: 'fill',
    d: 3,
    q: 'Para permitir que uma função aceite um parâmetro opcional, coloca-se um ______ depois do nome do parâmetro.',
    accept: ['?', 'ponto de interrogação', 'interrogacao'],
    why: 'O ? marca o parâmetro como opcional, por exemplo: function saudar(nome?: string). Assim a função pode ser chamada sem esse argumento.'
  },
  {
    t: 'single',
    d: 3,
    q: 'Qual destes erros o TypeScript apanha em tempo de desenvolvimento?',
    code: 'function somar(a: number, b: number) {\n  return a + b\n}\nsomar("2", 3)',
    opts: [
      'Passar uma string onde é esperado um número',
      'A função devolver um número',
      'O nome da função ser curto',
      'A falta de ponto e vírgula'
    ],
    ans: 0,
    why: 'O TypeScript deteta que o primeiro argumento é uma string quando o parâmetro espera um number, evitando um bug que só apareceria em execução.'
  },
  {
    t: 'multi',
    d: 2,
    q: 'Quais destas são boas práticas de tipagem?',
    opts: [
      'Evitar o tipo any',
      'Preferir tipos precisos',
      'Dar nomes claros às interfaces',
      'Tipar tudo como any para não dar erro'
    ],
    ansMulti: [0, 1, 2],
    why: 'Evitar any, ser preciso e nomear bem são as boas práticas. Tipar tudo como any anula o principal benefício do TypeScript.'
  }
]
