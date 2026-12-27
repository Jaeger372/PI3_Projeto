export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'O que distingue sobretudo uma aplicação móvel de um site aberto no browser?',
    opts: [
      'Aproveita recursos do dispositivo e é instalada na loja',
      'Não precisa de internet para nada',
      'Não tem interface',
      'Só funciona em computadores'
    ],
    ans: 0,
    hint: 'Pensa no que o telefone oferece e o browser não.',
    why: 'Uma aplicação móvel instala-se no dispositivo e pode usar recursos como câmara, notificações, sensores e armazenamento local, oferecendo uma experiência mais integrada.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'Qual é a principal vantagem de uma aplicação híbrida ou multiplataforma?',
    opts: [
      'Um único código serve Android e iOS',
      'É sempre mais rápida que a nativa',
      'Não precisa de loja para instalar',
      'Não consome bateria'
    ],
    ans: 0,
    hint: 'Pensa no esforço de manter duas aplicações separadas.',
    why: 'Uma aplicação multiplataforma (por exemplo com React Native ou Flutter) usa a mesma base de código para Android e iOS, reduzindo muito o tempo e o custo de desenvolvimento.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [1],
    q: 'Uma aplicação nativa tem, em regra, o melhor desempenho e o acesso mais direto aos recursos do sistema.',
    ansBool: true,
    why: 'Verdadeiro. Aplicações nativas (Kotlin/Java no Android, Swift no iOS) falam diretamente com o sistema, o que dá o melhor desempenho e acesso total às capacidades do dispositivo.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [2],
    q: 'A ferramenta que compila e empacota a aplicação para instalar no dispositivo ou emulador é o ______ de compilação.',
    accept: ['sdk', 'SDK', 'conjunto'],
    why: 'O SDK (Software Development Kit) reúne as ferramentas necessárias para compilar, executar e depurar a aplicação no dispositivo ou emulador.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'Para que serve um navegador de ecrãs (stack de navegação) numa aplicação móvel?',
    opts: [
      'Gerir a passagem entre ecrãs e o histórico de navegação',
      'Ligar a aplicação à base de dados',
      'Compilar o código',
      'Criar as notificações'
    ],
    ans: 0,
    why: 'O navegador de ecrãs gere a pilha de vistas: empurra e retira ecrãs, trata o botão de voltar e mantém o histórico, tal como um browser faz com páginas.'
  },
  {
    t: 'code',
    d: 3,
    topics: [3],
    q: 'Neste exemplo, o que acontece ao tocar no botão?',
    code: 'navigation.navigate("Detalhe", { id: 42 })',
    opts: [
      'Abre o ecrã Detalhe passando o parâmetro id com o valor 42',
      'Fecha a aplicação',
      'Recarrega a página web',
      'Cria um novo ecrã vazio'
    ],
    ans: 0,
    why: 'navigate abre o ecrã indicado e transporta um objeto de parâmetros. O ecrã de destino lê id (42) para saber que conteúdo mostrar.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [4],
    q: 'Quais destas afirmações sobre o ciclo de vida de um ecrã são verdadeiras?',
    opts: [
      'Existe um momento em que o ecrã aparece e outro em que desaparece',
      'O estado deve ser limpo quando o ecrã deixa de estar ativo',
      'Um ecrã pode ser montado e desmontado várias vezes',
      'O ciclo de vida só existe em aplicações web'
    ],
    ansMulti: [0, 1, 2],
    why: 'Os ecrãs têm fases (montagem, foco, desmontagem) e podem ser criados e destruídos várias vezes. Limpar subscrições e timers na desmontagem evita fugas de memória.'
  },
  {
    t: 'order',
    d: 3,
    topics: [4],
    q: 'Ordena o que deves fazer ao carregar dados num ecrã.',
    items: [
      'Mostrar um indicador de carregamento ao entrar',
      'Pedir os dados à API',
      'Guardar os dados no estado do ecrã',
      'Esconder o indicador e mostrar o conteúdo'
    ],
    why: 'A sequência correta informa o utilizador, obtém os dados, guarda-os no estado e revela o conteúdo. O indicador evita a sensação de que a aplicação bloqueou.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Qual é a melhor abordagem para o layout funcionar em ecrãs de tamanhos diferentes?',
    opts: [
      'Usar unidades flexíveis e layouts que se adaptam ao espaço',
      'Fixar tudo em píxeis exatos',
      'Criar uma aplicação separada por cada telemóvel',
      'Ignorar a orientação do ecrã'
    ],
    ans: 0,
    hint: 'Pensa em proporções, não em medidas fixas.',
    why: 'Unidades relativas (percentagens, flex, proporções) fazem o layout adaptar-se a telemóveis, tablets e diferentes densidades de ecrã. Valores fixos partem o layout.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'Porque as chamadas à API numa aplicação móvel devem ter em conta ligações instáveis?',
    opts: [
      'Porque a rede pode falhar e a aplicação deve reagir sem bloquear',
      'Porque os dados nunca mudam',
      'Porque a internet móvel é sempre rápida',
      'Porque a API é opcional'
    ],
    ans: 0,
    why: 'A rede móvel é intermitente. A aplicação deve tratar erros, mostrar estados de carregamento e, se possível, guardar dados para funcionar sem ligação.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [7],
    q: 'O armazenamento local permite guardar dados no dispositivo para a aplicação funcionar mesmo sem ligação.',
    ansBool: true,
    why: 'Verdadeiro. Guardar dados localmente (cache, preferências, conteúdos) permite que a aplicação funcione offline e sincronize quando a ligação regressa.'
  },
  {
    t: 'single',
    d: 3,
    topics: [7],
    q: 'Qual é um cuidado importante ao guardar dados sensíveis no dispositivo?',
    opts: [
      'Usar armazenamento seguro e nunca guardar segredos em texto simples',
      'Guardar tudo num ficheiro de texto acessível',
      'Guardar a palavra-passe junto do login',
      'Não há cuidados a ter'
    ],
    ans: 0,
    why: 'O dispositivo pode ser perdido ou comprometido. Dados sensíveis vão para armazenamento cifrado e os segredos nunca ficam em texto simples.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destes recursos exigem pedir autorização ao utilizador antes de serem usados?',
    opts: [
      'Câmara',
      'Localização',
      'Notificações',
      'Executar código próprio'
    ],
    ansMulti: [0, 1, 2],
    why: 'A câmara, a localização e as notificações são recursos privados e exigem consentimento explícito. Pedir autorização no contexto certo aumenta a probabilidade de o utilizador aceitar.'
  },
  {
    t: 'single',
    d: 3,
    topics: [9],
    q: 'Qual destas práticas ajuda a manter o desempenho e a fluidez da interface?',
    opts: [
      'Carregar apenas os dados e imagens necessários ao ecrã visível',
      'Carregar tudo de uma vez no arranque',
      'Evitar qualquer animação',
      'Usar imagens na resolução máxima sempre'
    ],
    ans: 0,
    why: 'Carregar só o que é visível (carregamento preguiçoso) e otimizar imagens mantém a interface fluida. Carregar tudo antecipadamente torna o arranque lento e consome memória.'
  },
  {
    t: 'order',
    d: 3,
    topics: [10],
    q: 'Ordena o processo de testar a aplicação antes de a publicar.',
    items: [
      'Testar em emulador durante o desenvolvimento',
      'Testar em dispositivos reais com diferentes tamanhos',
      'Corrigir os problemas encontrados',
      'Fazer uma verificação final em condições reais de uso'
    ],
    why: 'O emulador ajuda a iterar depressa, mas só o dispositivo real revela problemas de desempenho, sensores e gestos. Corrigir e rever antes de publicar poupa críticas nas avaliações.'
  },
  {
    t: 'single',
    d: 3,
    topics: [11],
    q: 'O que costuma ser exigido antes de publicar uma aplicação numa loja?',
    opts: [
      'Uma descrição, ícone, capturas e cumprir as regras da loja',
      'Apenas o ficheiro da aplicação',
      'Nada, a publicação é automática',
      'Uma palavra-passe da base de dados'
    ],
    ans: 0,
    why: 'As lojas exigem materiais (descrição, ícone, imagens) e o cumprimento das suas políticas. O processo de revisão pode rejeitar a aplicação se as regras não forem seguidas.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [11],
    q: 'Depois de publicada, a aplicação continua a poder receber atualizações com novas versões.',
    ansBool: true,
    why: 'Verdadeiro. Uma aplicação publicada recebe melhorias e correções através de novas versões submetidas à loja, que os utilizadores instalam.'
  }
]
