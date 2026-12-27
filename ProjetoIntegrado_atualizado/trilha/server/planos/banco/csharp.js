export default [
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'Qual é a diferença essencial entre tipos de valor e tipos de referência em C#?',
    opts: [
      'Os tipos de valor guardam o dado diretamente; os de referência guardam uma referência para o objeto',
      'Os tipos de valor são sempre strings',
      'Os tipos de referência não podem ser nulos',
      'Não há diferença em C#'
    ],
    ans: 0,
    hint: 'Pensa no que acontece ao atribuir uma variável a outra.',
    why: 'Atribuir um tipo de valor copia o dado; atribuir um tipo de referência copia a referência, pelo que ambas as variáveis apontam para o mesmo objeto. Esta diferença explica alterações inesperadas.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [4],
    q: 'O LINQ permite consultar coleções em memória, bases de dados e XML com uma sintaxe uniforme.',
    ansBool: true,
    why: 'Verdadeiro. O LINQ unifica a consulta de várias fontes de dados com operadores como Where, Select e GroupBy, tornando o código declarativo e legível.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'O que a palavra-chave await faz numa expressão assíncrona?',
    opts: [
      'Suspende o método até a tarefa terminar, libertando a thread durante a espera',
      'Bloqueia a thread até a tarefa terminar',
      'Cria uma nova thread para cada chamada',
      'Cancela a tarefa em curso'
    ],
    ans: 0,
    hint: 'A grande vantagem é não bloquear a thread enquanto espera por E/S.',
    why: 'await suspende o método de forma assíncrona e devolve o controlo ao chamador, sem bloquear a thread. Quando a tarefa conclui, a execução retoma. É fundamental em operações de entrada e saída.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas coleções genéricas fazem parte da biblioteca .NET?',
    opts: [
      'List',
      'Dictionary',
      'HashSet',
      'ArrayTable'
    ],
    ansMulti: [0, 1, 2],
    why: 'List, Dictionary e HashSet são coleções genéricas padrão. "ArrayTable" não existe na biblioteca; seria uma confusão entre array e tabela de hash.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'Para que serve a instrução using em C#?',
    opts: [
      'Garantir que um recurso IDisposable é libertado no fim do bloco',
      'Importar namespaces',
      'Criar threads',
      'Definir constantes'
    ],
    ans: 0,
    hint: 'Tem relação direta com a gestão de recursos.',
    why: 'A instrução using assegura que o método Dispose é chamado ao sair do bloco, mesmo em caso de exceção. É a forma idiomática de gerir ficheiros, ligações e outros recursos não geridos.'
  },
  {
    t: 'code',
    d: 2,
    topics: [1],
    q: 'O que imprime este código?',
    code: 'int a = 3;\nint b = a;\nb = 10;\nConsole.WriteLine(a);',
    opts: ['3', '10', '13', '0'],
    ans: 0,
    hint: 'int é um tipo de valor.',
    why: 'Como int é um tipo de valor, b = a copia o valor 3. Alterar b não afeta a, logo imprime 3. Se fosse uma classe, o comportamento seria diferente, porque a referência seria partilhada.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [7],
    q: 'Uma referência a um método que pode ser guardada numa variável e passada como argumento chama-se ______.',
    accept: ['delegado', 'delegate', 'delegados'],
    why: 'Os delegados são referências a métodos e permitem callbacks e eventos. As expressões lambda são uma forma concisa de criar delegados, e sustentam o LINQ.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'Qual é o papel das propriedades em C#?',
    opts: [
      'Controlar o acesso a campos através de métodos get e set',
      'Substituir as classes',
      'Compilar o código',
      'Gerir a memória automaticamente'
    ],
    ans: 0,
    why: 'As propriedades expõem o estado através de get/set, permitindo validação e encapsulamento. Escondem os campos e mantêm a flexibilidade de alterar a implementação interna sem quebrar o código que as usa.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [4],
    q: 'Quais destes operadores pertencem ao LINQ?',
    opts: [
      'Where',
      'Select',
      'OrderBy',
      'Commit'
    ],
    ansMulti: [0, 1, 2],
    why: 'Where filtra, Select projeta e OrderBy ordena. "Commit" pertence ao mundo das transações de base de dados, não ao LINQ.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [5],
    q: 'A execução de uma consulta LINQ é adiada até a consulta ser enumerada ou materializada.',
    ansBool: true,
    why: 'Verdadeiro. O LINQ usa execução diferida: a consulta só é executada quando os resultados são percorridos ou convertidos, como com ToList. Isto permite compor consultas sem custo imediato.'
  },
  {
    t: 'single',
    d: 3,
    topics: [8],
    q: 'Qual é a principal vantagem do ASP.NET Core para construir APIs?',
    opts: [
      'Ser leve, multiplataforma e com injeção de dependências integrada',
      'Só funcionar em Windows',
      'Não permitir testes',
      'Dispensar o uso de HTTP'
    ],
    ans: 0,
    why: 'O ASP.NET Core é multiplataforma e inclui injeção de dependências, encaminhamento por atributos e um pipeline de middleware configurável, sendo muito usado em APIs e microserviços.'
  },
  {
    t: 'order',
    d: 3,
    topics: [6],
    q: 'Ordena a sequência de execução de try/catch/finally em C#.',
    items: [
      'Executar o bloco try',
      'Se ocorrer exceção, executar o catch correspondente',
      'Executar o bloco finally',
      'Propagar a exceção se não for tratada'
    ],
    why: 'O try corre primeiro; em caso de erro, procura-se um catch compatível; o finally corre sempre; se a exceção não for tratada, propaga-se para o chamador.'
  },
  {
    t: 'code',
    d: 3,
    topics: [3],
    q: 'O que devolve este código?',
    code: 'var d = new Dictionary<string, int>();\nd["x"] = 1;\nd["x"] = d["x"] + 4;\nreturn d["x"];',
    opts: ['5', '1', '4', 'Dá exceção'],
    ans: 0,
    hint: 'A chave é atualizada com o valor anterior mais quatro.',
    why: 'Inserimos x com 1 e depois atualizamos para 1 + 4 = 5. O Dictionary substitui o valor associado a uma chave existente, logo devolve 5.'
  },
  {
    t: 'single',
    d: 3,
    topics: [7],
    q: 'Qual é a diferença entre um delegado e um evento?',
    opts: [
      'Um evento é um delegado que só pode ser invocado pelo tipo que o declara, notificando subscritores',
      'São exatamente a mesma coisa',
      'Um evento não pode ter subscritores',
      'Um delegado não pode apontar para métodos'
    ],
    ans: 0,
    why: 'O evento encapsula um delegado e restringe a invocação ao tipo que o declara, evitando que os subscritores se disparem uns aos outros. É o modelo base de interfaces gráficas e jogos.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [9],
    q: 'Quais destas ferramentas são usadas no ecossistema .NET?',
    opts: [
      'NuGet para gerir pacotes',
      'xUnit para testes unitários',
      'Visual Studio como ambiente de desenvolvimento',
      'Composer para dependências PHP'
    ],
    ansMulti: [0, 1, 2],
    why: 'O NuGet gere pacotes .NET, o xUnit é um framework de testes e o Visual Studio é um IDE comum. O Composer pertence ao ecossistema PHP, não ao .NET.'
  }
]
