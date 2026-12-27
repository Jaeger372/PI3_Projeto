export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'Qual é a principal vantagem do React em relação a manipular o DOM diretamente?',
    opts: [
      'Descreves o estado desejado da interface e o React trata de a atualizar',
      'Escreve-se menos HTML, mas o desempenho é sempre pior',
      'Elimina a necessidade de JavaScript',
      'Substitui o CSS por estilos em JavaScript'
    ],
    ans: 0,
    hint: 'Pensa em como declaras o resultado final em vez de cada passo.',
    why: 'O React é declarativo: descreves como a interface deve estar para um dado estado e ele calcula as alterações mínimas ao DOM. Manipular o DOM diretamente é imperativo e propenso a erros.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [0],
    q: 'O React é uma biblioteca de JavaScript para construir interfaces de utilizador.',
    ansBool: true,
    why: 'Correto. O React é uma biblioteca focada na camada de vista (interfaces), não um framework completo com tudo incluído.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'O que o compilador transforma quando escreves JSX?',
    code: 'const el = <h1 className="titulo">Olá</h1>',
    opts: [
      'Uma chamada a uma função que cria o elemento virtual',
      'Uma string de HTML pura inserida no DOM',
      'Um ficheiro CSS separado',
      'Uma consulta à base de dados'
    ],
    ans: 0,
    hint: 'O JSX não é HTML — é açúcar sintático para código JavaScript.',
    why: 'O JSX é transformado em chamadas de função (historically React.createElement, hoje o runtime automático do JSX) que produzem objetos que descrevem a interface.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [2],
    q: 'Em React, os dados que passam de um componente pai para um filho chamam-se ______.',
    accept: ['props', 'propriedades'],
    why: 'Chamam-se props (propriedades). São apenas de leitura: um componente nunca deve modificar as props que recebe.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [2],
    q: 'Quais destas afirmações sobre props são verdadeiras?',
    opts: [
      'São passadas do componente pai para o filho',
      'São imutáveis dentro do componente que as recebe',
      'Podem transportar funções, não só valores',
      'Podem ser alteradas pelo filho para atualizar o pai'
    ],
    ansMulti: [0, 1, 2],
    why: 'As props descem do pai para o filho, são imutáveis no recetor e podem transportar qualquer valor, incluindo funções (callbacks). Alterá-las diretamente no filho é um erro.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'Qual hook usas para guardar um valor que muda ao longo do tempo?',
    opts: ['useState', 'useStyle', 'useStore', 'useStatic'],
    ans: 0,
    hint: 'O nome do hook diz exatamente o que ele representa.',
    why: 'useState declara uma variável de estado e uma função para a atualizar. Sempre que o estado muda, o componente volta a renderizar.'
  },
  {
    t: 'code',
    d: 3,
    topics: [3],
    q: 'O que é mostrado no ecrã depois de clicar no botão uma vez?',
    code: 'function Contador() {\n  const [n, setN] = useState(0)\n  return <button onClick={() => setN(n + 1)}>{n}</button>\n}',
    opts: ['1', '0', 'NaN', 'O botão desaparece'],
    ans: 0,
    hint: 'setN é chamado com o valor atual mais um.',
    why: 'O estado começa em 0. Ao clicar, setN(n + 1) atualiza o estado para 1, o que provoca nova renderização e mostra 1.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [3],
    q: 'Chamar diretamente a função de atualização do estado durante a renderização é uma boa prática.',
    ansBool: false,
    why: 'Falso. Atualizar o estado durante a renderização provoca ciclos infinitos. As atualizações devem acontecer em resposta a eventos ou efeitos.'
  },
  {
    t: 'order',
    d: 3,
    topics: [4],
    q: 'Ordena os passos para criar um formulário controlado que mostra o que o utilizador escreve.',
    items: [
      'Declarar uma variável de estado para o valor do campo',
      'Ligar o atributo value do campo a essa variável de estado',
      'Adicionar um handler onChange que atualiza o estado',
      'Renderizar o valor atualizado automaticamente'
    ],
    why: 'Num formulário controlado o estado é a única fonte de verdade: declara-se o estado, liga-se ao campo, atualiza-se no onChange e o React reflete a mudança.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [5],
    q: 'Ao renderizar uma lista com map, quais são boas práticas?',
    opts: [
      'Atribuir uma prop key única e estável a cada elemento',
      'Usar o índice do array como key quando a lista é reordenada',
      'Devolver um elemento por cada item do array',
      'Filtrar com filter antes de mapear, se necessário'
    ],
    ansMulti: [0, 2, 3],
    why: 'A key deve ser estável e única — usar o índice em listas que reordenam causa bugs de estado. Mapear devolve um elemento por item e podes encadear filter antes de map.'
  },
  {
    t: 'single',
    d: 3,
    topics: [6],
    q: 'Para que serve o array de dependências do useEffect?',
    opts: [
      'Define quando o efeito volta a correr',
      'Define o estilo do componente',
      'Lista as props que o componente aceita',
      'Define a ordem das rotas'
    ],
    ans: 0,
    hint: 'Vazio significa "só uma vez".',
    why: 'O array de dependências controla quando o efeito reexecuta. Vazio corre só na entrada; com valores, corre quando algum deles muda; sem array, corre em todas as renderizações.'
  },
  {
    t: 'code',
    d: 3,
    topics: [6],
    q: 'Quantas vezes este efeito corre ao longo da vida do componente?',
    code: 'useEffect(() => {\n  console.log("montou")\n}, [])',
    opts: ['Uma vez, quando o componente entra no ecrã', 'Em todas as renderizações', 'Nunca', 'Sempre que o estado muda'],
    ans: 0,
    why: 'Com um array de dependências vazio, o efeito corre apenas uma vez, após a primeira renderização (montagem).'
  },
  {
    t: 'single',
    d: 3,
    topics: [8],
    q: 'Ao pedir dados a uma API, que estados deves representar na interface?',
    opts: [
      'A carregar, com erro e com dados',
      'Apenas com dados',
      'Apenas o erro',
      'Nenhum, os dados aparecem sozinhos'
    ],
    ans: 0,
    hint: 'O utilizador deve perceber sempre o que está a acontecer.',
    why: 'Representar os três estados (a carregar, erro, dados) torna a interface previsível e melhora muito a experiência, sobretudo em ligações lentas.'
  },
  {
    t: 'order',
    d: 3,
    topics: [8],
    q: 'Ordena os passos de um pedido a uma API dentro de um useEffect.',
    items: [
      'Marcar o estado como "a carregar"',
      'Fazer o pedido com fetch',
      'Verificar se a resposta foi bem-sucedida',
      'Guardar os dados no estado e desligar o "a carregar"',
      'Tratar o erro, se algo falhar'
    ],
    why: 'A sequência correta ativa o carregamento, pede os dados, valida a resposta, guarda no estado e trata erros. Tratar o erro é indispensável.'
  },
  {
    t: 'single',
    d: 2,
    topics: [9],
    q: 'Para que serve o React Router numa aplicação de página única?',
    opts: [
      'Ligar um caminho de URL a um componente, sem recarregar a página',
      'Criar a base de dados da aplicação',
      'Compilar o CSS',
      'Gerir as palavras-passe dos utilizadores'
    ],
    ans: 0,
    why: 'O React Router gere a navegação no cliente, associando URLs a componentes e permitindo parâmetros dinâmicos, sem recarregar a página.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [7],
    q: 'O Context é uma boa solução quando muitos componentes em níveis diferentes precisam do mesmo dado.',
    ansBool: true,
    why: 'Verdadeiro. O Context evita passar props por muitos níveis (prop drilling) quando um valor, como o tema ou o utilizador, é necessário em vários pontos.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [10],
    q: 'Que sinais indicam que um componente está bem desenhado?',
    opts: [
      'Recebe dados e devolve interface, sem efeitos escondidos',
      'Faz poucas coisas e fáceis de descrever',
      'Guarda o máximo de estado global possível',
      'Separa a lógica de dados da apresentação'
    ],
    ansMulti: [0, 1, 3],
    why: 'Um bom componente é previsível, focado e separa dados de apresentação. Encher tudo de estado global torna o código difícil de manter e testar.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [11],
    q: 'No fim do percurso, a aplicação React é compilada para ficheiros ______ e publicada num serviço de alojamento.',
    accept: ['estáticos', 'estaticos', 'static'],
    why: 'A compilação produz ficheiros estáticos (HTML, CSS e JavaScript) que podem ser alojados em serviços como Vercel, Netlify ou Cloudflare Pages.'
  },
  {
    t: 'single',
    d: 3,
    topics: [11],
    q: 'Porque é recomendado publicar a aplicação cedo?',
    opts: [
      'Para partilhar o link e receber feedback que orienta as melhorias',
      'Porque o código deixa de poder ser alterado depois',
      'Porque só assim o React funciona',
      'Para aumentar automaticamente os utilizadores'
    ],
    ans: 0,
    why: 'Publicar cedo permite mostrar o trabalho, recolher feedback real e iterar. É a melhor forma de aprender e de evoluir o projeto.'
  }
]
