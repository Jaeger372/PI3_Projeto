export default [
  {
    t: 'single',
    d: 1,
    q: 'Qual destas etiquetas representa o conteúdo principal da página?',
    opts: ['main', 'div', 'span', 'br'],
    ans: 0,
    why: 'A etiqueta main marca o conteúdo principal do documento. Ao contrário da div, tem significado semântico e melhora a acessibilidade.'
  },
  {
    t: 'multi',
    d: 1,
    q: 'Quais destas são etiquetas semânticas de HTML?',
    opts: ['header', 'nav', 'footer', 'box'],
    ansMulti: [0, 1, 2],
    why: 'header, nav e footer descrevem a função do conteúdo. "box" não é uma etiqueta HTML — é um conceito de CSS.'
  },
  {
    t: 'single',
    d: 2,
    q: 'O que compõe o modelo de caixa (box model) do CSS?',
    opts: [
      'Conteúdo, preenchimento, borda e margem',
      'Apenas a cor e a fonte',
      'Somente a largura e a altura',
      'O nome da classe e o id'
    ],
    ans: 0,
    hint: 'São quatro camadas, de dentro para fora.',
    why: 'Cada elemento é uma caixa com conteúdo, padding (preenchimento), border (borda) e margin (margem), de dentro para fora.'
  },
  {
    t: 'single',
    d: 2,
    q: 'Qual é a cor final deste texto?',
    code: '.titulo { color: blue; }\n#main .titulo { color: red; }\n<h1 id="main"><span class="titulo">Olá</span></h1>',
    opts: ['Vermelho', 'Azul', 'Preto', 'Roxo'],
    ans: 0,
    hint: 'O seletor por id tem maior especificidade.',
    why: 'A regra que usa o id tem maior especificidade do que a regra por classe, por isso vence. Compreender a especificidade evita lutar contra o CSS.'
  },
  {
    t: 'fill',
    d: 2,
    q: 'Para alinhar e distribuir elementos numa linha ou coluna usa-se o módulo de layout ______.',
    accept: ['flexbox', 'flex', 'display flex'],
    why: 'O Flexbox organiza elementos numa direção (linha ou coluna) com alinhamento fácil, ideal para barras de navegação e componentes.'
  },
  {
    t: 'bool',
    d: 2,
    q: 'O box-sizing: border-box faz com que a largura definida inclua o preenchimento e a borda.',
    ansBool: true,
    why: 'Verdadeiro. Com border-box, width e height incluem padding e border, o que torna o cálculo do layout muito mais previsível.'
  },
  {
    t: 'single',
    d: 2,
    q: 'Para que servem as media queries?',
    opts: [
      'Aplicar estilos diferentes consoante o tamanho do ecrã',
      'Fazer pedidos ao servidor',
      'Carregar imagens mais depressa',
      'Criar animações'
    ],
    ans: 0,
    why: 'As media queries permitem aplicar regras CSS consoante características do dispositivo, como a largura do ecrã — a base do design responsivo.'
  },
  {
    t: 'multi',
    d: 3,
    q: 'Quais destas afirmações sobre CSS Grid são verdadeiras?',
    opts: [
      'Permite criar layouts em duas dimensões',
      'Trabalha com linhas e colunas ao mesmo tempo',
      'Substitui por completo o Flexbox',
      'É útil para estruturas de página completas'
    ],
    ansMulti: [0, 1, 3],
    why: 'O Grid trabalha em duas dimensões e é ótimo para layouts de página. Não substitui o Flexbox — complementam-se conforme o caso.'
  },
  {
    t: 'order',
    d: 3,
    q: 'Ordena os passos do browser ao carregar e aplicar uma página.',
    items: [
      'Interpreta o HTML e constrói a árvore de elementos',
      'Carrega e aplica o CSS',
      'Calcula a disposição dos elementos na página',
      'Desenha os elementos no ecrã',
      'Executa o JavaScript que altera a página'
    ],
    why: 'O browser interpreta o HTML, aplica o CSS, calcula o layout, pinta os elementos e só depois executa o JavaScript que pode alterar o resultado.'
  },
  {
    t: 'bool',
    d: 2,
    q: 'O texto alternativo (alt) numa imagem serve apenas para descrever a imagem a quem a vê.',
    ansBool: false,
    why: 'Falso. O alt é essencial para quem não consegue ver a imagem (leitores de ecrã) e para quando a imagem não carrega. Melhora a acessibilidade e o SEO.'
  },
  {
    t: 'single',
    d: 3,
    q: 'O que acontece com este layout?',
    code: '.pai { display: flex; justify-content: space-between; }',
    opts: [
      'Os filhos são distribuídos com espaço igual entre eles',
      'Os filhos ficam todos à esquerda',
      'Os filhos ficam empilhados na vertical',
      'Os filhos desaparecem'
    ],
    ans: 0,
    why: 'space-between distribui o espaço livre entre os elementos, colocando o primeiro no início e o último no fim do eixo principal.'
  },
  {
    t: 'multi',
    d: 3,
    q: 'Quais destas são boas práticas de acessibilidade web?',
    opts: [
      'Garantir contraste suficiente entre texto e fundo',
      'Permitir navegação por teclado',
      'Usar texto muito pequeno para caber mais',
      'Associar etiquetas aos campos de formulário'
    ],
    ansMulti: [0, 1, 3],
    why: 'Contraste, navegação por teclado e etiquetas associadas tornam o site utilizável por todos. Texto muito pequeno prejudica a leitura e a acessibilidade.'
  },
  {
    t: 'fill',
    d: 3,
    q: 'Para guardar valores reutilizáveis, como cores, em CSS usa-se uma ______ CSS.',
    accept: ['variável', 'variavel', 'custom property', 'propriedade personalizada'],
    why: 'As variáveis CSS (custom properties), definidas com --nome, mantêm cores e medidas consistentes em todo o projeto e facilitam alterações.'
  },
  {
    t: 'single',
    d: 2,
    q: 'Qual é a diferença entre padding e margin?',
    opts: [
      'O padding é o espaço interior à borda e a margin o espaço exterior',
      'São sinónimos',
      'A margin é interior e o padding exterior',
      'O padding só existe em imagens'
    ],
    ans: 0,
    why: 'O padding é o espaço entre o conteúdo e a borda (dentro do elemento); a margin é o espaço entre o elemento e os vizinhos (fora do elemento).'
  },
  {
    t: 'bool',
    d: 3,
    q: 'Usar etiquetas semânticas como section e article não tem qualquer efeito na acessibilidade.',
    ansBool: false,
    why: 'Falso. As etiquetas semânticas dão significado à estrutura, ajudam os leitores de ecrã a navegar e melhoram o posicionamento nos motores de busca.'
  }
]
