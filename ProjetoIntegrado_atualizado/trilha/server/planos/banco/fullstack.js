export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'O que acontece quando escreves um endereço no browser e carregas em Enter?',
    opts: [
      'O browser pede a página ao servidor, que responde com o conteúdo',
      'O browser cria a base de dados',
      'O servidor desliga',
      'Nada acontece'
    ],
    ans: 0,
    hint: 'Pensa em quem pede e quem responde.',
    why: 'O browser envia um pedido ao servidor que aloja o site. O servidor responde com o conteúdo (HTML, CSS, JavaScript), que o browser interpreta e mostra.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [0],
    q: 'A web funciona com um modelo de pedido e resposta entre cliente e servidor.',
    ansBool: true,
    why: 'Verdadeiro. O cliente (browser) pede e o servidor responde. É o modelo base sobre o qual tudo o resto se constrói.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [1],
    q: 'Quais destes elementos fazem parte do frontend de uma aplicação?',
    opts: [
      'HTML, CSS e JavaScript',
      'Componentes e estado da interface',
      'A base de dados',
      'O motor de regras de negócio no servidor'
    ],
    ansMulti: [0, 1],
    why: 'O frontend é tudo o que corre no browser: estrutura (HTML), estilo (CSS), comportamento e componentes. A base de dados e as regras no servidor pertencem ao backend.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'O que caracteriza o backend de uma aplicação?',
    opts: [
      'Corre no servidor e trata da lógica, dos dados e da segurança',
      'É o que o utilizador vê no ecrã',
      'Define apenas as cores',
      'Só existe em aplicações móveis'
    ],
    ans: 0,
    hint: 'Pensa no que o utilizador não vê.',
    why: 'O backend corre no servidor: aplica regras de negócio, acede à base de dados, autentica utilizadores e responde à API. É invisível para o utilizador.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'O que é uma API numa arquitetura web?',
    opts: [
      'Uma interface que permite ao frontend e ao backend comunicar por pedidos e respostas',
      'Uma base de dados',
      'Uma linguagem de programação',
      'Um tipo de servidor'
    ],
    ans: 0,
    hint: 'API é a "ponte" entre as partes da aplicação.',
    why: 'A API define como as partes comunicam: o frontend faz pedidos a endpoints e recebe respostas (normalmente em JSON). É a fronteira entre a interface e a lógica.'
  },
  {
    t: 'code',
    d: 3,
    topics: [3],
    q: 'O que este código faz no frontend?',
    code: "const res = await fetch('/api/plans')\nconst dados = await res.json()",
    opts: [
      'Pede a lista de planos à API e converte a resposta em dados utilizáveis',
      'Guarda os planos na base de dados',
      'Apaga os planos',
      'Cria um servidor'
    ],
    ans: 0,
    why: 'O fetch pede o recurso à API e o json() converte o corpo da resposta em objetos JavaScript que a interface pode mostrar. Quem guarda na base de dados é o backend.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [4],
    q: 'Quais destas afirmações sobre a base de dados numa aplicação full-stack são verdadeiras?',
    opts: [
      'Guarda os dados de forma persistente',
      'É acedida pelo backend e nunca diretamente pelo browser',
      'Pode ser relacional ou não relacional',
      'Deve ficar exposta publicamente para ser mais rápida'
    ],
    ansMulti: [0, 1, 2],
    why: 'A base de dados persiste os dados, é acedida apenas pelo backend (que valida e autoriza) e pode ser relacional ou não relacional. Expor a base de dados publicamente é um erro grave de segurança.'
  },
  {
    t: 'order',
    d: 3,
    topics: [5],
    q: 'Ordena o fluxo de um início de sessão numa aplicação full-stack.',
    items: [
      'O utilizador envia o email e a palavra-passe',
      'O backend verifica as credenciais',
      'O backend cria uma sessão ou token',
      'O frontend guarda o token e usa-o nos pedidos seguintes'
    ],
    why: 'O fluxo começa nas credenciais, o backend valida, emite um token e o frontend passa a enviá-lo em cada pedido. Assim o backend sabe quem está a pedir sem pedir a palavra-passe outra vez.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'Porque é que o estado no frontend não substitui a base de dados?',
    opts: [
      'Porque o estado desaparece ao recarregar a página e os dados têm de persistir',
      'Porque é mais lento',
      'Porque ocupa pouco espaço',
      'Porque o browser não permite'
    ],
    ans: 0,
    hint: 'Pensa no que acontece ao atualizar a página.',
    why: 'O estado vive apenas em memória e perde-se ao recarregar. Os dados que têm de durar entre sessões e utilizadores pertencem à base de dados, no servidor.'
  },
  {
    t: 'code',
    d: 3,
    topics: [6],
    q: 'O que falta a este código para ser robusto?',
    code: "const res = await fetch('/api/plans')\nconst dados = await res.json()\nsetPlans(dados)",
    opts: [
      'Tratar os estados de carregamento e de erro',
      'Adicionar mais CSS',
      'Mudar o nome da função',
      'Nada, está perfeito'
    ],
    ans: 0,
    hint: 'E se o pedido falhar?',
    why: 'O código assume que o pedido corre sempre bem. Falta tratar o estado de carregamento, verificar se a resposta foi bem-sucedida e capturar erros, para a interface não quebrar.'
  },
  {
    t: 'single',
    d: 3,
    topics: [7],
    q: 'Porque é importante tratar erros na integração entre frontend e backend?',
    opts: [
      'Porque os pedidos podem falhar e a interface deve informar e recuperar',
      'Porque torna a aplicação mais bonita',
      'Porque o servidor nunca falha',
      'Porque poupa memória'
    ],
    ans: 0,
    why: 'Rede, servidor e validação podem falhar. Tratar os erros e mostrar mensagens claras evita que o utilizador fique perdido e torna a aplicação confiável.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destas são boas práticas de segurança numa aplicação full-stack?',
    opts: [
      'Validar e autorizar cada pedido no backend',
      'Nunca confiar apenas na validação feita no frontend',
      'Guardar segredos em variáveis de ambiente',
      'Confiar em todos os pedidos porque vêm do próprio site'
    ],
    ansMulti: [0, 1, 2],
    why: 'Cada pedido é validado e autorizado no backend, a validação do frontend é conveniência e não garantia, e os segredos ficam fora do código. Confiar em todos os pedidos é a receita para falhas graves.'
  },
  {
    t: 'single',
    d: 3,
    topics: [8],
    q: 'O que significa o princípio "nunca confies no cliente"?',
    opts: [
      'Que tudo o que vem do browser tem de ser validado e autorizado no servidor',
      'Que não se deve usar browsers',
      'Que o cliente é sempre malicioso',
      'Que o servidor não deve responder'
    ],
    ans: 0,
    why: 'O cliente está nas mãos do utilizador, que pode alterar pedidos. Por isso o servidor valida e autoriza sempre, mesmo que o frontend já o tenha feito.'
  },
  {
    t: 'order',
    d: 3,
    topics: [9],
    q: 'Ordena os passos para publicar e manter uma aplicação full-stack.',
    items: [
      'Preparar a configuração de produção e os segredos',
      'Publicar o frontend e o backend',
      'Monitorizar erros e desempenho',
      'Lançar melhorias de forma contínua'
    ],
    why: 'A publicação exige configuração e segredos corretos; depois monitoriza-se para detetar problemas e itera-se com melhorias. A manutenção é tão importante como o lançamento.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [9],
    q: 'Uma aplicação full-stack exige manter e evoluir o código depois de a publicar.',
    ansBool: true,
    why: 'Verdadeiro. Publicar é o início: há bugs a corrigir, melhorias a fazer e requisitos que mudam. Manter e evoluir faz parte do trabalho de desenvolvimento.'
  },
  {
    t: 'single',
    d: 3,
    topics: [9],
    q: 'Porque é útil separar o frontend do backend em duas aplicações?',
    opts: [
      'Permite evoluir e publicar cada parte de forma independente',
      'Torna o código mais lento',
      'Elimina a necessidade de API',
      'Impede a reutilização'
    ],
    ans: 0,
    why: 'A separação permite que frontend e backend evoluam em ritmos próprios e que a API sirva também aplicações móveis. É a base das arquiteturas modernas de aplicações web.'
  }
]
