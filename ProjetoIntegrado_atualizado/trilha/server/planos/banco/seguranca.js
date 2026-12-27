export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'Qual é o objetivo central da segurança na web?',
    opts: [
      'Proteger a confidencialidade, integridade e disponibilidade dos dados',
      'Deixar o site mais bonito',
      'Aumentar a velocidade do servidor',
      'Reduzir o custo do alojamento'
    ],
    ans: 0,
    hint: 'Pensa nos três pilares clássicos da segurança.',
    why: 'A segurança protege os dados em três dimensões: confidencialidade (só quem deve acede), integridade (não são alterados) e disponibilidade (estão acessíveis quando necessário).'
  },
  {
    t: 'bool',
    d: 1,
    topics: [0],
    q: 'A segurança é apenas responsabilidade da equipa de informática e não dos programadores.',
    ansBool: false,
    why: 'Falso. A segurança é responsabilidade de todos. Grande parte das vulnerabilidades nasce de código mal escrito, pelo que quem programa tem um papel central em preveni-las.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'O que defende o princípio do menor privilégio?',
    opts: [
      'Cada utilizador ou sistema deve ter apenas as permissões necessárias',
      'Todos devem ser administradores para não haver bloqueios',
      'As permissões não devem existir',
      'Só o dono pode usar o sistema'
    ],
    ans: 0,
    hint: 'Quanto menos poder, menor o dano possível.',
    why: 'O menor privilégio limita cada conta ao estritamente necessário. Se uma conta for comprometida, o atacante só consegue fazer o que essa conta podia — muito menos do que se fosse administrador.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'Qual é a forma correta de guardar palavras-passe?',
    opts: [
      'Com um algoritmo de hashing próprio, com sal, nunca em texto simples',
      'Em texto simples para se poder recuperar',
      'Cifradas de forma reversível',
      'Não é preciso guardar'
    ],
    ans: 0,
    hint: 'Nunca se deve conseguir ler a palavra-passe original.',
    why: 'As palavras-passe guardam-se como hashes com sal (bcrypt, argon2). Assim, mesmo que a base de dados seja exposta, não é possível recuperar as palavras-passe originais.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [2],
    q: 'Quais destas práticas reforçam a autenticação?',
    opts: [
      'Exigir palavras-passe longas e únicas',
      'Ativar autenticação de dois fatores',
      'Limitar tentativas de início de sessão',
      'Permitir palavras-passe como "1234" por serem fáceis'
    ],
    ansMulti: [0, 1, 2],
    why: 'Palavras-passe longas, dois fatores e limitação de tentativas dificultam muito os ataques. Permitir palavras-passe fracas é a forma mais rápida de ser comprometido.'
  },
  {
    t: 'single',
    d: 3,
    topics: [3],
    q: 'Qual é a diferença entre autenticação e autorização?',
    opts: [
      'A autenticação confirma quem és; a autorização decide o que podes fazer',
      'São a mesma coisa',
      'A autorização confirma a identidade',
      'A autenticação controla as permissões'
    ],
    ans: 0,
    hint: 'Primeiro provas quem és, depois o sistema decide o que podes aceder.',
    why: 'A autenticação verifica a identidade (login). A autorização, feita depois, decide o que essa identidade pode fazer. Confundir as duas leva a falhas graves de permissões.'
  },
  {
    t: 'order',
    d: 3,
    topics: [3],
    q: 'Ordena o percurso de uma sessão autenticada.',
    items: [
      'O utilizador envia as credenciais',
      'O servidor verifica e cria uma sessão ou token',
      'O cliente guarda a sessão e envia-a nos pedidos seguintes',
      'O servidor valida a sessão e autoriza o pedido'
    ],
    why: 'A sessão começa com as credenciais, o servidor valida e emite um token ou sessão, o cliente envia-o nos pedidos seguintes e o servidor volta a validá-lo. Cada pedido é verificado, nunca se confia apenas no primeiro.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [4],
    q: 'Quais destas são ameaças comuns na web?',
    opts: [
      'Injeção de SQL',
      'Cross-Site Scripting (XSS)',
      'Cross-Site Request Forgery (CSRF)',
      'Usar HTTPS'
    ],
    ansMulti: [0, 1, 2],
    why: 'Injeção de SQL, XSS e CSRF são ataques clássicos que exploram código mal escrito. Usar HTTPS é uma proteção, não uma ameaça.'
  },
  {
    t: 'code',
    d: 3,
    topics: [4],
    q: 'O que permite este código vulnerável?',
    code: "const query = `SELECT * FROM users WHERE email = '${email}'`",
    opts: [
      'Injeção de SQL, se o email contiver código SQL',
      'Acelerar a consulta',
      'Nada de especial',
      'Validar o email'
    ],
    ans: 0,
    hint: 'Pensa no que acontece se o campo email contiver aspas e código SQL.',
    why: 'Colar diretamente o valor do utilizador na consulta permite injeção de SQL: um email malicioso pode alterar a consulta e expor ou destruir dados. A solução são consultas com parâmetros.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Porque é essencial validar os dados de entrada no servidor?',
    opts: [
      'Porque nunca se confia no cliente, que pode enviar qualquer coisa',
      'Porque torna o servidor mais rápido',
      'Porque o cliente valida sempre bem',
      'Porque poupa memória'
    ],
    ans: 0,
    hint: 'A validação no cliente pode ser contornada.',
    why: 'A validação no browser serve a experiência, mas pode ser contornada. A validação que conta é a do servidor, que recebe tudo o que o cliente quiser enviar.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'O que garante o HTTPS?',
    opts: [
      'Que os dados entre o browser e o servidor são cifrados e autênticos',
      'Que o site é sempre rápido',
      'Que não há erros no código',
      'Que a base de dados está segura'
    ],
    ans: 0,
    why: 'O HTTPS cifra a comunicação e autentica o servidor, impedindo que alguém no meio da ligação leia ou altere os dados. É hoje obrigatório em qualquer site.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [6],
    q: 'Sem HTTPS, os dados como palavras-passe podem ser lidos por quem intercepte a ligação.',
    ansBool: true,
    why: 'Verdadeiro. Sem cifra, o tráfego é legível por quem esteja na rede. O HTTPS torna essa interceção inútil.'
  },
  {
    t: 'single',
    d: 3,
    topics: [7],
    q: 'Qual é a diferença entre cifra simétrica e assimétrica?',
    opts: [
      'A simétrica usa a mesma chave para cifrar e decifrar; a assimétrica usa um par de chaves',
      'São iguais',
      'A assimétrica não usa chaves',
      'A simétrica é reversível e a assimétrica não'
    ],
    ans: 0,
    hint: 'Simétrica = uma chave; assimétrica = duas chaves relacionadas.',
    why: 'A cifra simétrica usa uma única chave (rápida, boa para grandes volumes). A assimétrica usa um par de chaves pública e privada, útil para trocar chaves e assinar, embora mais lenta.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destas práticas reduzem o risco das dependências de terceiros?',
    opts: [
      'Manter as bibliotecas atualizadas',
      'Verificar vulnerabilidades conhecidas regularmente',
      'Instalar qualquer pacote sem verificar a origem',
      'Remover dependências que já não são usadas'
    ],
    ansMulti: [0, 1, 3],
    why: 'Atualizar, auditar vulnerabilidades e remover o que não se usa reduz a superfície de ataque. Instalar pacotes sem verificar a origem é uma porta aberta a código malicioso.'
  },
  {
    t: 'order',
    d: 3,
    topics: [9],
    q: 'Ordena a resposta a um incidente de segurança.',
    items: [
      'Detetar e confirmar o incidente',
      'Conter o impacto, isolando o sistema afetado',
      'Analisar a causa e eliminar a vulnerabilidade',
      'Recuperar o serviço e documentar o que aconteceu'
    ],
    why: 'A resposta segue uma sequência: detetar, conter, analisar e corrigir, recuperar e documentar. Conter antes de analisar limita o dano enquanto se investiga.'
  },
  {
    t: 'single',
    d: 3,
    topics: [10],
    q: 'O que significa fazer testes de intrusão (pentest) de forma ética?',
    opts: [
      'Testar a segurança com autorização explícita e no âmbito acordado',
      'Atacar qualquer sistema que se encontre',
      'Explorar falhas para pedir dinheiro',
      'Divulgar dados de utilizadores'
    ],
    ans: 0,
    hint: 'A diferença entre um profissional e um criminoso é a autorização.',
    why: 'Um pentest ético realiza-se sempre com autorização e dentro de um âmbito definido, com o objetivo de encontrar e corrigir falhas. Atacar sistemas sem permissão é crime.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [10],
    q: 'A segurança deve ser pensada desde o início do projeto e não apenas no fim.',
    ansBool: true,
    why: 'Verdadeiro. Integrar a segurança desde o início (security by design) é muito mais eficaz e barato do que tentar corrigir vulnerabilidades depois de o sistema estar construído.'
  }
]
