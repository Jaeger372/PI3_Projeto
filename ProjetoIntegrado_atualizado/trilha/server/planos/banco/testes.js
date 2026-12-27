export default [
  {
    t: 'single',
    d: 1,
    topics: [2],
    q: 'O que caracteriza um bom teste unitário?',
    opts: [
      'Ser rápido, determinístico e isolado de recursos externos',
      'Depender da base de dados real e da rede',
      'Demorar vários minutos a correr',
      'Só ser executado em produção'
    ],
    ans: 0,
    hint: 'Um teste unitário verifica uma unidade pequena e isolada.',
    why: 'Um teste unitário deve ser rápido, determinístico e independente de recursos externos. Isolar dependências com simulações (mocks) mantém o foco na unidade e evita flutuações.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [6],
    q: 'Uma cobertura de testes de 100% garante que o software não tem defeitos.',
    ansBool: false,
    why: 'Falso. A cobertura mede a percentagem de código executada, não a qualidade das verificações. Uma cobertura alta com asserções fracas dá falsa segurança. A cobertura é uma orientação, não uma garantia.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'Na pirâmide de testes, o que deve estar na base?',
    opts: [
      'Muitos testes unitários, rápidos e baratos',
      'Poucos testes de ponta a ponta',
      'Apenas testes de carga',
      'Nenhum teste automatizado'
    ],
    ans: 0,
    hint: 'A base sustenta tudo o resto e é a mais numerosa.',
    why: 'A pirâmide coloca muitos testes unitários na base, testes de integração no meio e poucos testes de ponta a ponta no topo. Isto dá confiança com rapidez e custo baixo.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas situações são típicas de testes de integração e não de testes unitários?',
    opts: [
      'Verificar a interação com uma base de dados real',
      'Testar a comunicação entre dois módulos',
      'Validar a configuração do ambiente de execução',
      'Testar uma função pura de soma'
    ],
    ansMulti: [0, 1, 2],
    why: 'Os testes de integração verificam a colaboração entre componentes e recursos reais. Testar uma função pura isolada é precisamente o domínio do teste unitário.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Qual é a sequência do ciclo de desenvolvimento orientado a testes (TDD)?',
    opts: [
      'Escrever um teste que falha, escrever o código mínimo para passar, refatorar',
      'Escrever todo o código e testar no fim do projeto',
      'Escrever a documentação antes de tudo',
      'Nunca escrever testes'
    ],
    ans: 0,
    hint: 'O teste vem sempre primeiro.',
    why: 'No TDD escreve-se o teste antes do código, garantindo que ele falha; depois escreve-se o mínimo para passar; por fim refatora-se. Este ciclo curto força um design testável e reduz defeitos.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [1],
    q: 'Os testes que simulam o percurso real do utilizador através da aplicação, do início ao fim, chamam-se testes de ponta a ______.',
    accept: ['ponta', 'a ponta'],
    why: 'Os testes de ponta a ponta cobrem o fluxo completo do utilizador e dão a maior confiança sobre o funcionamento global, mas são lentos e frágeis, por isso são poucos.'
  },
  {
    t: 'single',
    d: 2,
    topics: [7],
    q: 'Qual é o papel da integração contínua na estratégia de testes?',
    opts: [
      'Correr automaticamente os testes a cada alteração, detetando regressões cedo',
      'Substituir os testes manuais por revisões de código',
      'Aumentar o tempo entre publicações',
      'Eliminar a necessidade de testes unitários'
    ],
    ans: 0,
    why: 'A integração contínua executa os testes a cada alteração, detetando regressões logo que surgem, quando são baratas de corrigir. É o que torna os testes úteis no dia a dia.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'O que um teste de carga procura avaliar?',
    opts: [
      'O tempo de resposta sob utilização intensa',
      'O débito do sistema com muitos utilizadores simultâneos',
      'A capacidade de identificar gargalos antes da produção',
      'A paleta de cores da interface'
    ],
    ansMulti: [0, 1, 2],
    why: 'Os testes de carga medem tempo de resposta, débito e identificam gargalos sob pressão. A paleta de cores é uma questão de design, não de desempenho.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [9],
    q: 'A segurança deve ser testada desde o início do desenvolvimento e não apenas no fim.',
    ansBool: true,
    why: 'Verdadeiro. Testar segurança tarde significa descobrir vulnerabilidades estruturais quando são caras de corrigir. Análise estática e dinâmica, a par da revisão de código, devem acompanhar todo o ciclo.'
  },
  {
    t: 'single',
    d: 3,
    topics: [4],
    q: 'Porque é que os testes de ponta a ponta são, em geral, frágeis?',
    opts: [
      'Porque dependem de muitos componentes e de detalhes da interface que mudam com frequência',
      'Porque são demasiado rápidos',
      'Porque não verificam nada',
      'Porque só correm em produção'
    ],
    ans: 0,
    why: 'Os testes de ponta a ponta atravessam toda a aplicação e ficam sensíveis a mudanças na interface e nos fluxos. Por isso cobrem apenas os percursos críticos, em menor número.'
  },
  {
    t: 'order',
    d: 3,
    topics: [1],
    q: 'Ordena a pirâmide de testes do mais numeroso para o menos numeroso.',
    items: [
      'Testes unitários',
      'Testes de integração',
      'Testes de ponta a ponta'
    ],
    why: 'A pirâmide tem muitos testes unitários na base, menos de integração no meio e poucos de ponta a ponta no topo. Esta distribuição equilibra confiança, velocidade e custo de manutenção.'
  },
  {
    t: 'code',
    d: 3,
    topics: [5],
    q: 'Este teste verifica qual comportamento?',
    code: 'function somar(a, b) { return a + b }\ntest("soma dois números", () => {\n  expect(somar(2, 3)).toBe(5)\n})',
    opts: [
      'Que a função somar devolve a soma correta de dois números',
      'Que a função somar é rápida',
      'Que a função somar usa a rede',
      'Que a função somar guarda dados'
    ],
    ans: 0,
    hint: 'Repara no que o teste afirma sobre o resultado.',
    why: 'O teste verifica que somar(2, 3) devolve 5, ou seja, que a unidade se comporta como esperado. Um bom teste unitário verifica um comportamento específico e determinístico.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'Para que serve uma simulação (mock) num teste unitário?',
    opts: [
      'Substituir uma dependência externa por uma versão controlada',
      'Acelerar a compilação',
      'Aumentar a cobertura automaticamente',
      'Apagar os testes antigos'
    ],
    ans: 0,
    why: 'Um mock substitui uma dependência real (base de dados, API, relógio) por uma versão controlada, tornando o teste isolado e determinístico. Isto mantém o foco na unidade em teste.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [7],
    q: 'Quais destas ferramentas são usadas para automatizar testes?',
    opts: [
      'Jest',
      'pytest',
      'JUnit',
      'Excel'
    ],
    ansMulti: [0, 1, 2],
    why: 'Jest (JavaScript), pytest (Python) e JUnit (Java) são frameworks de teste amplamente usados. O Excel é uma folha de cálculo, sem relação com automação de testes de software.'
  }
]
