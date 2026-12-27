export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'O que permite fazer o Node.js, ao contrário do JavaScript no browser?',
    opts: [
      'Executar JavaScript fora do browser, por exemplo no servidor',
      'Escrever CSS com JavaScript',
      'Desenhar páginas sem HTML',
      'Substituir a base de dados'
    ],
    ans: 0,
    hint: 'Pensa onde o JavaScript corre quando não está dentro de uma página web.',
    why: 'O Node.js é um ambiente de execução que tira o JavaScript do browser. Permite correr código no servidor, aceder ao sistema de ficheiros e construir serviços e APIs.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [0],
    q: 'O Node.js usa o motor V8, o mesmo motor de JavaScript do navegador Chrome.',
    ansBool: true,
    why: 'Verdadeiro. O Node.js assenta no motor V8 do Chrome, o que lhe dá um desempenho de execução muito rápido.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'Para que serve o ficheiro package.json num projeto Node.js?',
    opts: [
      'Descrever o projeto, as dependências e os comandos disponíveis',
      'Guardar as imagens do site',
      'Compilar o CSS',
      'Servir de base de dados'
    ],
    ans: 0,
    hint: 'É a "carta de identidade" do projeto.',
    why: 'O package.json descreve o nome e a versão do projeto, lista as dependências e define scripts (comandos). O npm lê este ficheiro para instalar e gerir pacotes.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [1],
    q: 'O comando que instala todos os pacotes listados no package.json é ______ install.',
    accept: ['npm', 'npm install'],
    why: 'O npm (Node Package Manager) é o gestor de pacotes. Correr npm install lê o package.json e instala todas as dependências na pasta node_modules.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'Que módulo nativo do Node.js usas para ler e escrever ficheiros no disco?',
    opts: ['fs', 'http', 'path', 'os'],
    ans: 0,
    hint: 'O nome vem de "file system".',
    why: 'O módulo fs (file system) permite ler, escrever, criar e apagar ficheiros. O http cria servidores, o path trata caminhos e o os dá informação do sistema.'
  },
  {
    t: 'code',
    d: 3,
    topics: [2],
    q: 'O que imprime este código?',
    code: "import { join } from 'node:path'\nconsole.log(join('pasta', 'sub', 'ficheiro.txt'))",
    opts: ['pasta/sub/ficheiro.txt', 'pasta\\sub\\ficheiro.txt sempre', 'pasta sub ficheiro.txt', 'Erro'],
    ans: 0,
    hint: 'O join constrói caminhos e usa o separador correto do sistema.',
    why: 'O join junta os segmentos com o separador do sistema operativo. Em sistemas tipo Unix o resultado é pasta/sub/ficheiro.txt; no Windows seria com barras invertidas.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas afirmações sobre o event loop do Node.js são verdadeiras?',
    opts: [
      'Permite tratar muitos pedidos com uma única linha de execução',
      'As operações de entrada/saída não bloqueiam o programa',
      'A execução do JavaScript é sempre paralela em vários núcleos',
      'As funções de callback são executadas quando a operação termina'
    ],
    ansMulti: [0, 1, 3],
    why: 'O Node.js é single-threaded mas não bloqueante: o event loop delega operações de I/O ao sistema e retoma o código (callbacks) quando estas terminam. O JavaScript em si corre num só fio, não em paralelo.'
  },
  {
    t: 'order',
    d: 3,
    topics: [3],
    q: 'Ordena o que acontece quando uma operação assíncrona é lançada.',
    items: [
      'O código chama a função assíncrona e continua a execução',
      'A operação é entregue ao sistema para ser realizada',
      'Quando a operação termina, a função de retorno fica em espera',
      'O event loop executa a função de retorno'
    ],
    why: 'O Node não espera: lança a operação, continua, e só quando esta termina é que a callback é colocada na fila e executada pelo event loop. É isto que o torna eficiente em I/O.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Qual destes módulos usas para criar um servidor HTTP simples, sem frameworks?',
    opts: ['http', 'fs', 'url', 'buffer'],
    ans: 0,
    hint: 'O nome está diretamente ligado ao protocolo da web.',
    why: 'O módulo http permite criar um servidor que responde a pedidos. É a base sobre a qual frameworks como o Express são construídos.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Qual é a principal vantagem de usar o Express em vez do módulo http puro?',
    opts: [
      'Simplifica o encaminhamento de rotas e o tratamento de pedidos',
      'Aumenta a segurança automaticamente',
      'Dispensa a base de dados',
      'Compila o JavaScript para binário'
    ],
    ans: 0,
    why: 'O Express é um framework minimalista que simplifica a definição de rotas, o acesso a parâmetros e a organização do código, tornando as APIs mais fáceis de escrever e manter.'
  },
  {
    t: 'code',
    d: 3,
    topics: [5],
    q: 'Que resposta devolve este servidor Express a um pedido GET em /?',
    code: "app.get('/', (req, res) => {\n  res.json({ ok: true })\n})",
    opts: ['Um objeto JSON com ok verdadeiro', 'Uma página HTML', 'Um erro 404', 'Nada'],
    ans: 0,
    why: 'res.json envia a resposta em formato JSON e define o cabeçalho de tipo de conteúdo adequado. O cliente recebe {"ok":true}.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'Num caminho de rota como /planos/:id, para que serve o :id?',
    opts: [
      'É um parâmetro dinâmico, acedido em req.params.id',
      'É um ficheiro de imagem',
      'É o nome da base de dados',
      'É um comentário'
    ],
    ans: 0,
    hint: 'Os dois pontos marcam uma parte variável do caminho.',
    why: 'O :id marca um segmento variável. Para /planos/42, o valor "42" fica disponível em req.params.id. É essencial para rotas que apontam para um recurso específico.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [7],
    q: 'Ao desenhar uma API REST para "planos", quais são boas práticas?',
    opts: [
      'Usar GET para ler, POST para criar, PUT/PATCH para atualizar e DELETE para apagar',
      'Usar substantivos nos caminhos, como /planos',
      'Devolver códigos de estado adequados (200, 201, 404)',
      'Usar o método POST para todas as operações'
    ],
    ansMulti: [0, 1, 2],
    why: 'O REST usa os métodos HTTP com o significado correto, caminhos com substantivos e códigos de estado que comunicam o resultado. Usar sempre POST ignora a semântica do protocolo.'
  },
  {
    t: 'code',
    d: 3,
    topics: [7],
    q: 'Que código de estado HTTP deve uma API devolver quando cria um recurso com sucesso?',
    opts: ['201', '404', '500', '301'],
    ans: 0,
    why: 'O 201 (Created) indica que um novo recurso foi criado. O 404 significa "não encontrado", o 500 é erro do servidor e o 301 é um redirecionamento.'
  },
  {
    t: 'single',
    d: 3,
    topics: [8],
    q: 'Porque deves validar os dados que chegam do cliente antes de os guardar?',
    opts: [
      'Para evitar dados inválidos e ataques como injeção',
      'Para deixar o servidor mais lento',
      'Porque o cliente nunca erra',
      'Para gastar menos memória'
    ],
    ans: 0,
    hint: 'Nunca confies no que vem de fora.',
    why: 'O cliente é controlado pelo utilizador, logo é sempre suspeito. Validar campos, tipos e limites evita dados corrompidos, falhas e ataques como injeção de SQL.'
  },
  {
    t: 'order',
    d: 3,
    topics: [8],
    q: 'Ordena os passos ao tratar um pedido POST que cria um plano.',
    items: [
      'Ler e interpretar o corpo do pedido',
      'Validar os campos recebidos',
      'Guardar o registo na base de dados',
      'Devolver uma resposta com o recurso criado'
    ],
    why: 'A ordem correta lê os dados, valida-os, guarda-os e só então responde. Validar antes de guardar impede que dados inválidos cheguem à base de dados.'
  },
  {
    t: 'single',
    d: 3,
    topics: [9],
    q: 'Qual destes é um sistema de base de dados relacional que podes usar com Node.js?',
    opts: ['PostgreSQL', 'HTML', 'CSS', 'React'],
    ans: 0,
    why: 'PostgreSQL é um sistema de base de dados relacional. HTML, CSS e React são tecnologias de interface, não bases de dados.'
  },
  {
    t: 'single',
    d: 3,
    topics: [10],
    q: 'Porque não deves escrever consultas SQL colando diretamente texto vindo do utilizador?',
    opts: [
      'Porque abre a porta a injeção de SQL; usa-se consultas com parâmetros',
      'Porque o SQL não aceita texto',
      'Porque torna a base de dados mais rápida',
      'Porque o Node.js proíbe SQL'
    ],
    ans: 0,
    hint: 'Pensa no que acontece se o utilizador escrever código SQL dentro de um campo.',
    why: 'Colar texto do utilizador na consulta permite injeção de SQL, um dos ataques mais graves. As consultas com parâmetros (prepared statements) tratam os valores como dados, nunca como código.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [11],
    q: 'Antes de publicar uma API em produção, o que deves garantir?',
    opts: [
      'Não expor segredos como chaves de base de dados no código',
      'Ativar HTTPS e validar todas as entradas',
      'Guardar as palavras-passe em texto simples para ser mais rápido',
      'Tratar erros sem revelar detalhes internos ao cliente'
    ],
    ansMulti: [0, 1, 3],
    why: 'Segredos ficam em variáveis de ambiente, o tráfego deve ser cifrado com HTTPS, as entradas validadas e os erros tratados sem expor informação interna. Guardar palavras-passe em texto simples é um erro grave.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [11],
    q: 'As variáveis de ambiente são uma boa forma de guardar chaves secretas fora do código-fonte.',
    ansBool: true,
    why: 'Verdadeiro. Variáveis de ambiente (e ficheiros .env ignorados pelo git) mantêm segredos fora do código, evitando que sejam expostos no repositório.'
  }
]
