export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'Na terminologia MDA (Mecânicas, Dinâmicas, Estética), o que são as dinâmicas?',
    opts: [
      'Os comportamentos que emergem quando o jogador interage com as mecânicas',
      'As regras escritas no documento de design',
      'Os gráficos e efeitos visuais',
      'As emoções pretendidas pelo autor'
    ],
    ans: 0,
    hint: 'As mecânicas são as regras; as dinâmicas são o que acontece quando o jogador as usa.',
    why: 'No quadro MDA, as mecânicas são as regras e ações, as dinâmicas são o comportamento emergente da interação do jogador com essas regras, e a estética é a experiência emocional resultante.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [1],
    q: 'O core loop é a ação central que o jogador repete durante a maior parte do jogo.',
    ansBool: true,
    why: 'Verdadeiro. O core loop (explorar-combater-recolher-melhorar, por exemplo) é o ciclo de ação que sustenta a experiência e que todo o resto deve alimentar e variar.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'Segundo a teoria do fluxo (flow), para manter o jogador envolvido a dificuldade deve:',
    opts: [
      'Acompanhar o crescimento da competência do jogador',
      'Ser sempre a máxima possível',
      'Ser sempre mínima para não frustrar',
      'Ser aleatória a cada nível'
    ],
    ans: 0,
    hint: 'O fluxo vive entre o tédio e a ansiedade.',
    why: 'O fluxo ocorre quando o desafio está ligeiramente acima da competência atual. Se a dificuldade for demasiado baixa surge o tédio; demasiado alta, a ansiedade. A curva deve subir com a habilidade.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas são técnicas de level design para guiar o jogador sem texto?',
    opts: [
      'Composição, luz e cor para destacar o caminho principal',
      'Bloquear caminhos falsos com obstáculos naturais',
      'Usar o mesmo material em todas as paredes para dar uniformidade',
      'Oferecer escolhas com consequências significativas'
    ],
    ansMulti: [0, 1, 3],
    why: 'Luz, cor e composição conduzem o olhar; obstáculos naturais canalizam o movimento; escolhas com peso criam agência. Uniformizar tudo elimina as pistas visuais que orientam o jogador.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'O que é uma estratégia dominante e porque é um problema de balanceamento?',
    opts: [
      'Uma opção tão forte que torna as outras irrelevantes, reduzindo a variedade de jogo',
      'Uma estratégia usada apenas por jogadores avançados',
      'Uma tática que só funciona em multijogador',
      'Um erro de programação que quebra o jogo'
    ],
    ans: 0,
    why: 'Quando uma opção é sempre a melhor, os jogadores convergem para ela e o jogo perde profundidade. O balanceamento procura que várias opções sejam viáveis em contextos diferentes.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [5],
    q: 'Quando a narrativa e as mecânicas de um jogo se contradizem surge a dissonância ______.',
    accept: ['ludonarrativa', 'ludo-narrativa', 'ludonarrativo'],
    why: 'A dissonância ludonarrativa acontece quando o que a história diz entra em conflito com o que o jogador faz, como ser um herói bondoso cujas ações são violentas.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'Qual é o principal objetivo de um protótipo na fase inicial de design?',
    opts: [
      'Responder cedo à pergunta mais importante: isto é divertido?',
      'Produzir a arte final com a melhor qualidade possível',
      'Escrever a documentação completa do jogo',
      'Otimizar o desempenho para todas as plataformas'
    ],
    ans: 0,
    why: 'O protótipo é feio mas jogável e serve para testar a diversão da ideia antes de investir em produção. Falhar cedo e barato evita meses de trabalho numa mecânica que não funciona.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [7],
    q: 'Num playtest, intervir e explicar ao jogador como resolver ajuda a recolher melhores dados.',
    ansBool: false,
    why: 'Falso. Intervir contamina os dados: o objetivo é observar onde o jogo comunica mal. Deixar o jogador hesitar revela os problemas reais de compreensão.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destas são medidas de acessibilidade relevantes no design de jogos?',
    opts: [
      'Remapeamento completo dos controlos',
      'Legendas e opções de tamanho e contraste do texto',
      'Modos de redução de movimento e de vibração',
      'Aumentar a dificuldade mínima obrigatória para todos'
    ],
    ansMulti: [0, 1, 2],
    why: 'Remapeamento, legendas e opções de conforto visual alargam o público e melhoram a experiência para todos. Forçar dificuldade alta exclui jogadores em vez de os incluir.'
  },
  {
    t: 'single',
    d: 3,
    topics: [4],
    q: 'Numa economia de jogo, o que provoca inflação de recursos?',
    opts: [
      'Gerar recursos mais depressa do que são gastos, tornando-os sem valor',
      'Aumentar o preço dos itens na loja',
      'Reduzir o número de inimigos',
      'Diminuir a duração dos níveis'
    ],
    ans: 0,
    why: 'A inflação surge quando a entrada de recursos excede os sumidouros. Os recursos perdem valor, o jogador deixa de fazer escolhas significativas e a progressão perde sentido. É preciso equilibrar fontes e consumos.'
  },
  {
    t: 'order',
    d: 3,
    topics: [2],
    q: 'Ordena as etapas de uma progressão de dificuldade bem desenhada.',
    items: [
      'Ensinar uma mecânica em segurança',
      'Testá-la isoladamente com dificuldade crescente',
      'Combiná-la com mecânicas já aprendidas',
      'Subverter a expectativa com um desafio que exige mestria'
    ],
    why: 'Primeiro ensina-se sem risco, depois testa-se, combina-se com o que já se sabe e só então se exige mestria com uma subversão. Queimar etapas produz frustração.'
  },
  {
    t: 'code',
    d: 3,
    topics: [4],
    q: 'Com esta fórmula de dano, quanto dano inflige um ataque com força 30 e defesa 10?',
    code: 'const dano = Math.max(1, Math.round(forca * (100 / (100 + defesa))))\nconst forca = 30\nconst defesa = 10\nreturn dano',
    opts: ['27', '30', '20', '1'],
    ans: 0,
    hint: 'Calcula 30 * (100 / 110).',
    why: '100/(100+10) = 0,909; 30 * 0,909 = 27,27; arredondado dá 27. A redução por defesa usa uma curva decrescente que nunca zera o dano, evitando imortalidade.'
  },
  {
    t: 'single',
    d: 1,
    topics: [9],
    q: 'Qual é o papel do game design document?',
    opts: [
      'Servir de referência comum à equipa sobre mecânicas, níveis e metas',
      'Substituir os testes com jogadores',
      'Guardar o código-fonte do jogo',
      'Definir a linguagem de programação a usar'
    ],
    ans: 0,
    why: 'O documento de design alinha a equipa em torno de uma visão comum. Em projetos ágeis prefere-se documentação viva e curta, mas a visão tem de existir para evitar que cada área reme em direção diferente.'
  },
  {
    t: 'single',
    d: 3,
    topics: [1],
    q: 'Uma variação do core loop que muda o objetivo principal mas reutiliza as competências centrais chama-se:',
    opts: [
      'Loop secundário',
      'Loop principal',
      'Cutscene',
      'Patch de conteúdo'
    ],
    ans: 0,
    why: 'Os loops secundários (secundary loops) reutilizam as competências do núcleo com objetivos diferentes, alargando a experiência sem exigir aprender mecânicas novas do zero.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [7],
    q: 'Um playtest deve ser feito apenas no fim do desenvolvimento, quando o jogo está completo.',
    ansBool: false,
    why: 'Falso. Testar cedo e muitas vezes deteta problemas de compreensão e diversão quando ainda são baratos de corrigir. Esperar pelo fim significa descobrir falhas estruturais demasiado tarde.'
  }
]
