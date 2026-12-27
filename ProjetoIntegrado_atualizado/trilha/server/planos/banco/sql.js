export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'O que distingue uma base de dados relacional das restantes formas de guardar dados?',
    opts: [
      'Organiza os dados em tabelas com relações entre elas',
      'Guarda tudo num único ficheiro de texto',
      'Não permite consultas',
      'Só guarda imagens'
    ],
    ans: 0,
    hint: 'Pensa em linhas, colunas e ligações entre tabelas.',
    why: 'Numa base de dados relacional os dados vivem em tabelas (linhas e colunas) ligadas por chaves. Essa estrutura permite consultas poderosas e garante consistência.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [0],
    q: 'SQL é a linguagem usada para consultar e manipular bases de dados relacionais.',
    ansBool: true,
    why: 'Verdadeiro. SQL (Structured Query Language) é a linguagem padrão para criar, consultar e alterar dados em bases de dados relacionais.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'Qual é a melhor escolha de tipo de coluna para guardar uma data de nascimento?',
    opts: ['DATE', 'INTEGER', 'VARCHAR grande', 'BLOB'],
    ans: 0,
    hint: 'Escolhe o tipo que representa exatamente o significado do dado.',
    why: 'O tipo DATE representa datas e permite comparações e cálculos corretos. Guardar datas como texto impede ordenações e cálculos fiáveis.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [2],
    q: 'Quais destas afirmações sobre chaves são verdadeiras?',
    opts: [
      'A chave primária identifica cada linha de forma única',
      'A chave estrangeira liga uma linha a outra tabela',
      'Uma tabela pode ter várias chaves primárias diferentes',
      'A chave primária não pode ser nula'
    ],
    ansMulti: [0, 1, 3],
    why: 'A chave primária identifica cada registo e nunca é nula. A chave estrangeira cria a ligação a outra tabela. Uma tabela tem uma única chave primária (embora possa ser composta por várias colunas).'
  },
  {
    t: 'fill',
    d: 2,
    topics: [3],
    q: 'A instrução SQL que lê dados de uma tabela começa pela palavra ______.',
    accept: ['select', 'SELECT'],
    why: 'O SELECT é a instrução de leitura. A forma geral é SELECT colunas FROM tabela WHERE condição.'
  },
  {
    t: 'code',
    d: 2,
    topics: [3],
    q: 'O que devolve esta consulta?',
    code: 'SELECT nome FROM alunos WHERE nota >= 10',
    opts: [
      'Os nomes dos alunos com nota igual ou superior a 10',
      'Todos os nomes',
      'As notas de todos os alunos',
      'Uma tabela nova'
    ],
    ans: 0,
    hint: 'O WHERE filtra as linhas que cumprem a condição.',
    why: 'A consulta lê a coluna nome apenas das linhas em que a nota é maior ou igual a 10. O WHERE funciona como um filtro sobre as linhas.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Qual instrução deves usar para alterar o valor de uma coluna em linhas já existentes?',
    opts: ['UPDATE', 'INSERT', 'SELECT', 'DROP'],
    ans: 0,
    hint: 'INSERT cria, UPDATE altera, DELETE apaga.',
    why: 'O UPDATE altera valores em linhas existentes e usa normalmente uma cláusula WHERE para limitar quais as linhas afetadas.'
  },
  {
    t: 'order',
    d: 3,
    topics: [4],
    q: 'Ordena os passos de uma operação de atualização segura.',
    items: [
      'Escrever a instrução UPDATE com a tabela',
      'Definir os novos valores com SET',
      'Limitar as linhas afetadas com WHERE',
      'Executar e confirmar quantas linhas foram alteradas'
    ],
    why: 'Sem WHERE, um UPDATE altera todas as linhas — um erro clássico e perigoso. Escrever a condição antes de executar e confirmar o número de linhas afetadas é a prática segura.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Qual função de agregação usas para contar o número de linhas de um grupo?',
    opts: ['COUNT', 'SUM', 'AVG', 'MAX'],
    ans: 0,
    hint: 'Contar não é somar nem calcular a média.',
    why: 'O COUNT conta linhas. O SUM soma valores, o AVG calcula a média e o MAX devolve o maior valor.'
  },
  {
    t: 'code',
    d: 3,
    topics: [5],
    q: 'O que devolve esta consulta?',
    code: 'SELECT curso, COUNT(*) AS total\nFROM alunos\nGROUP BY curso',
    opts: [
      'Uma linha por curso com o número de alunos desse curso',
      'O total de todos os alunos',
      'Uma lista de nomes',
      'A média das notas'
    ],
    ans: 0,
    why: 'O GROUP BY agrupa as linhas por curso e o COUNT(*) conta quantas existem em cada grupo. O resultado tem uma linha por curso com o respetivo total.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [6],
    q: 'Quais destas afirmações sobre junções (JOIN) são verdadeiras?',
    opts: [
      'Combinam linhas de duas tabelas com base numa condição',
      'O INNER JOIN devolve apenas as linhas que têm correspondência',
      'O LEFT JOIN mantém todas as linhas da tabela da esquerda',
      'O JOIN serve para apagar tabelas'
    ],
    ansMulti: [0, 1, 2],
    why: 'As junções combinam tabelas por uma condição. O INNER JOIN só devolve correspondências; o LEFT JOIN mantém todas as linhas da esquerda, preenchendo com nulos quando não há correspondência.'
  },
  {
    t: 'code',
    d: 3,
    topics: [6],
    q: 'O que faz esta consulta?',
    code: 'SELECT a.nome, c.titulo\nFROM alunos a\nJOIN cursos c ON a.curso_id = c.id',
    opts: [
      'Junta cada aluno ao título do seu curso',
      'Cria uma tabela nova',
      'Apaga alunos sem curso',
      'Conta os alunos'
    ],
    ans: 0,
    why: 'A junção liga cada aluno ao curso correspondente através da chave estrangeira curso_id, devolvendo o nome do aluno com o título do curso.'
  },
  {
    t: 'single',
    d: 3,
    topics: [7],
    q: 'Qual é o objetivo principal da normalização de uma base de dados?',
    opts: [
      'Reduzir a repetição de dados e evitar inconsistências',
      'Aumentar o tamanho das tabelas',
      'Guardar tudo numa só tabela',
      'Eliminar as chaves'
    ],
    ans: 0,
    hint: 'Pensa no problema de guardar o mesmo dado em vários lugares.',
    why: 'A normalização organiza os dados em tabelas sem repetição desnecessária. Isto evita inconsistências (o mesmo dado com valores diferentes em sítios diferentes) e poupa espaço.'
  },
  {
    t: 'single',
    d: 3,
    topics: [8],
    q: 'Para que serve um índice numa tabela?',
    opts: [
      'Acelerar as consultas que filtram ou ordenam por essa coluna',
      'Guardar uma cópia de segurança dos dados',
      'Impedir a inserção de dados',
      'Definir a chave primária'
    ],
    ans: 0,
    hint: 'É como o índice de um livro: encontra-se mais depressa.',
    why: 'Um índice acelera a procura por uma coluna, evitando percorrer a tabela toda. Tem um custo: ocupa espaço e torna as escritas ligeiramente mais lentas.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [9],
    q: 'Uma transação garante que um conjunto de operações é executado por completo ou não é executado de todo.',
    ansBool: true,
    why: 'Verdadeiro. As transações são atómicas: ou todas as operações têm sucesso e são confirmadas (commit), ou todas são revertidas (rollback). Isto protege a integridade dos dados.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [10],
    q: 'Quais destas são boas práticas de segurança numa base de dados?',
    opts: [
      'Usar consultas com parâmetros em vez de concatenar texto',
      'Dar a cada aplicação apenas os privilégios de que precisa',
      'Usar o utilizador root para tudo por ser mais simples',
      'Guardar palavras-passe com um algoritmo de hashing'
    ],
    ansMulti: [0, 1, 3],
    why: 'Consultas parametrizadas travam a injeção de SQL, o menor privilégio limita o dano de um comprometimento e as palavras-passe nunca se guardam em texto simples. Usar root para tudo multiplica o risco.'
  },
  {
    t: 'single',
    d: 3,
    topics: [10],
    q: 'Porque não deves guardar palavras-passe em texto simples na base de dados?',
    opts: [
      'Porque quem aceder à base de dados ficaria com todas as palavras-passe',
      'Porque ocupa demasiado espaço',
      'Porque o SQL não aceita texto',
      'Porque torna as consultas lentas'
    ],
    ans: 0,
    why: 'Se a base de dados for exposta, as palavras-passe em texto simples ficam imediatamente comprometidas. Guardam-se apenas valores de hash com um algoritmo próprio para o efeito.'
  }
]
