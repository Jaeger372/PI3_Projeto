export default [
  {
    id: 'python',
    title: 'Python',
    keys: ['python', 'py', 'pandas', 'numpy', 'django', 'flask', 'fastapi', 'script python', 'automacao', 'automação'],
    summary: 'Aprender Python desde a sintaxe à construção de aplicações: estruturas de dados, funções, módulos, ficheiros, orientação a objetos, bibliotecas científicas e APIs.',
    topics: [
      { name: 'O que distingue o Python', explanation: 'O Python é uma linguagem interpretada, de tipagem dinâmica e sintaxe legível, criada para privilegiar a clareza do código. É usado em ciência de dados, automação, web e scripting. O seu ecossistema de bibliotecas é um dos maiores de qualquer linguagem.' },
      { name: 'Tipos, variáveis e mutabilidade', explanation: 'O Python tem tipos como int, float, str, bool, list, tuple, dict e set. A distinção crucial é entre objetos mutáveis (list, dict, set) e imutáveis (str, tuple, int). Passar um objeto mutável para uma função permite que esta o altere, o que causa erros subtis se não for tido em conta.' },
      { name: 'Estruturas de dados e compreensões', explanation: 'As listas guardam sequências ordenadas, os dicionários associam chaves a valores e os conjuntos garantem unicidade. As compreensões de lista, dicionário e conjunto permitem construir estruturas de forma concisa e eficiente. Escolher a estrutura certa determina a complexidade do código.' },
      { name: 'Funções, argumentos e âmbito', explanation: 'As funções encapsulam lógica e podem receber argumentos posicionais, nomeados, com valores por omissão, ou número variável (*args, **kwargs). O âmbito determina onde uma variável existe. As funções são objetos de primeira classe: podem ser passadas e devolvidas.' },
      { name: 'Módulos, pacotes e ambientes', explanation: 'O código organiza-se em módulos e pacotes, importados com import. Ambientes virtuais isolam as dependências de cada projeto, evitando conflitos de versões. O pip instala pacotes e o requirements.txt ou pyproject.toml registam as dependências.' },
      { name: 'Ficheiros, exceções e contexto', explanation: 'Os ficheiros abrem-se com open e o gestor de contexto with garante que são fechados mesmo em caso de erro. As exceções tratam-se com try, except, else e finally. Capturar exceções específicas é melhor do que capturar tudo indiscriminadamente.' },
      { name: 'Orientação a objetos em Python', explanation: 'As classes definem atributos e métodos, e o método __init__ inicializa instâncias. O Python suporta herança, composição e métodos especiais (dunder) como __str__ e __eq__. As propriedades (property) controlam o acesso aos atributos.' },
      { name: 'Iteradores, geradores e funções de ordem superior', explanation: 'Os geradores produzem valores a pedido com yield, poupando memória em grandes volumes de dados. As funções map, filter e reduce, e a expressão lambda, permitem estilo funcional. Compreender iteráveis e iteradores explica o funcionamento do for.' },
      { name: 'Bibliotecas de dados: NumPy e pandas', explanation: 'O NumPy oferece arrays multidimensionais e operações vetorizadas rápidas. O pandas fornece DataFrames para manipular dados tabulares, com filtragem, agrupamento e junção. A vetorização é muito mais rápida do que percorrer elementos em Python puro.' },
      { name: 'Web e APIs com Flask e FastAPI', explanation: 'O Flask é minimalista e direto para APIs e sites pequenos. O FastAPI assenta em anotações de tipo e é assíncrono e rápido, com documentação automática. Ambos ligam rotas a funções que devolvem respostas, normalmente em JSON.' },
      { name: 'Boas práticas e testes', explanation: 'Seguir a convenção PEP 8, usar nomes claros e escrever docstrings torna o código legível. Ferramentas como pytest, black, ruff e mypy automatizam testes, formatação e verificação de tipos. Testar cedo evita regressões à medida que o projeto cresce.' }
    ],
    quiz: [
      { question: 'Qual é a diferença entre uma lista e uma tupla em Python?', options: ['A lista é mutável e a tupla imutável', 'A tupla é mutável e a lista imutável', 'São iguais', 'A tupla só aceita números'], answer: 0, explanation: 'As listas podem ser alteradas; as tuplas não, o que as torna adequadas para dados fixos.' },
      { question: 'Para que serve um ambiente virtual?', options: ['Isolar as dependências de cada projeto', 'Acelerar o interpretador', 'Compilar Python para C', 'Criar interfaces gráficas'], answer: 0, explanation: 'Os ambientes virtuais evitam conflitos de versões entre projetos.' },
      { question: 'O que faz a palavra-chave yield?', options: ['Produz um valor e suspende a função, criando um gerador', 'Termina o programa', 'Cria uma thread', 'Importa um módulo'], answer: 0, explanation: 'yield transforma a função num gerador que produz valores a pedido.' }
    ]
  },
  {
    id: 'algoritmos',
    title: 'Algoritmos e Estruturas de Dados',
    keys: ['algoritmos', 'algoritmo', 'estruturas de dados', 'complexidade', 'big o', 'ordenacao', 'ordenação', 'arvores', 'árvores', 'grafos', 'recursao', 'recursão', 'programacao dinamica', 'programação dinâmica'],
    summary: 'Pensar como um programador: análise de complexidade, estruturas de dados, ordenação, procura, recursão, grafos e programação dinâmica.',
    topics: [
      { name: 'Análise de complexidade e notação Big O', explanation: 'A notação Big O descreve como o tempo ou a memória crescem com o tamanho da entrada, ignorando constantes. Por exemplo, a procura linear é O(n) e a binária é O(log n). Escolher o algoritmo certo importa mais do que micro-otimizações, sobretudo em grandes volumes.' },
      { name: 'Arrays e listas ligadas', explanation: 'Um array permite acesso direto por índice em tempo constante, mas inserir ou remover no meio é caro. Uma lista ligada insere e remove em tempo constante se tiveres a referência, mas acede em tempo linear. A escolha depende do padrão de uso.' },
      { name: 'Pilhas, filas e deques', explanation: 'A pilha segue a ordem LIFO (último a entrar, primeiro a sair) e a fila segue FIFO. São a base de expressões, retrocesso, percurso de grafos e escalonamento. Um deque permite inserir e remover em ambas as extremidades.' },
      { name: 'Tabelas de hash', explanation: 'Uma tabela de hash associa chaves a valores com acesso médio em tempo constante. Colisões resolvem-se por encadeamento ou endereçamento aberto. A qualidade da função de hash determina o desempenho; em casos patológicos degrada para O(n).' },
      { name: 'Árvores e árvores de procura binária', explanation: 'As árvores organizam dados em hierarquia. Numa árvore de procura binária, cada nó tem filhos menores à esquerda e maiores à direita, dando procura em O(log n) se estiver equilibrada. Árvores balanceadas, como AVL e rubro-negras, garantem esse equilíbrio.' },
      { name: 'Ordenação', explanation: 'Algoritmos como quicksort e mergesort ordenam em O(n log n) no caso médio, enquanto a ordenação por bolha é O(n²). O mergesort é estável e previsível; o quicksort é rápido na prática mas tem pior caso O(n²). A escolha depende dos dados e das garantias exigidas.' },
      { name: 'Procura e pesquisa binária', explanation: 'A pesquisa binária encontra um elemento num array ordenado descartando metade do espaço em cada passo, em O(log n). Exige que os dados estejam ordenados. A pesquisa por interpolação é uma variante útil em distribuições uniformes.' },
      { name: 'Recursão e divisão para conquistar', explanation: 'A recursão resolve um problema em termos de versões mais pequenas de si mesmo, com um caso base. A técnica de divisão para conquistar parte o problema em subproblemas, resolve-os e combina os resultados. Cuidado com a profundidade, que pode esgotar a pilha.' },
      { name: 'Grafos e percursos', explanation: 'Os grafos modelam relações: redes sociais, mapas, dependências. Representam-se por listas ou matrizes de adjacência. A procura em largura (BFS) encontra o caminho mais curto em grafos não ponderados e a procura em profundidade (DFS) explora caminhos e deteta ciclos.' },
      { name: 'Programação dinâmica e greedy', explanation: 'A programação dinâmica resolve problemas sobrepostos guardando resultados intermédios, como no cálculo de Fibonacci ou na mochila. Os algoritmos greedy fazem a escolha localmente ótima, correta apenas em certos problemas. Reconhecer a estrutura do problema é a chave.' }
    ],
    quiz: [
      { question: 'Qual é a complexidade média da pesquisa binária?', options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], answer: 0, explanation: 'A pesquisa binária descarta metade dos dados a cada passo, logo é logarítmica.' },
      { question: 'Que estrutura segue a ordem FIFO?', options: ['A fila', 'A pilha', 'A árvore', 'O grafo'], answer: 0, explanation: 'A fila atende primeiro quem chegou primeiro (first in, first out).' },
      { question: 'O que caracteriza a programação dinâmica?', options: ['Guardar subresultados para evitar cálculos repetidos', 'Escolher sempre o maior valor', 'Ordenar antes de calcular', 'Usar apenas recursão'], answer: 0, explanation: 'A programação dinâmica memoriza subproblemas sobrepostos para ganhar eficiência.' }
    ]
  },
  {
    id: 'cpp',
    title: 'C e C++',
    keys: ['c', 'c++', 'cpp', 'csharp nao', 'linguagem c', 'ponteiros', 'memoria', 'memória', 'stl', 'programacao de sistemas', 'sistemas'],
    summary: 'Compreender a programação de baixo nível: tipos, ponteiros, gestão de memória, estruturas, C++ moderno e a biblioteca padrão.',
    topics: [
      { name: 'O que distingue C e C++', explanation: 'O C é uma linguagem de sistemas, próxima do hardware, com controlo total da memória e sem recolha automática de lixo. O C++ acrescenta orientação a objetos, genéricos e a biblioteca padrão (STL). Ambas são usadas em sistemas operativos, jogos, embutidos e software de alto desempenho.' },
      { name: 'Tipos, declaração e conversões', explanation: 'Os tipos têm tamanhos definidos pela plataforma (int, char, float, double). As conversões implícitas podem perder informação, pelo que se usam conversões explícitas. Compreender representação binária, complemento para dois e vírgula flutuante evita erros subtis.' },
      { name: 'Ponteiros e referências', explanation: 'Um ponteiro guarda um endereço de memória, permitindo acesso indireto e aritmética de ponteiros. As referências, no C++, são aliases seguros de variáveis. Os ponteiros são poderosos e perigosos: um ponteiro inválido corrompe memória e provoca falhas difíceis de depurar.' },
      { name: 'Gestão de memória: stack e heap', explanation: 'A stack guarda variáveis locais e cresce e encolhe automaticamente. A heap é gerida manualmente com malloc/free em C e new/delete em C++. Fugas de memória e acessos fora dos limites são as falhas mais comuns; o C++ moderno usa ponteiros inteligentes para as evitar.' },
      { name: 'Estruturas, uniões e enumerações', explanation: 'As estruturas agrupam campos de tipos diferentes; as uniões partilham a mesma memória entre campos; as enumerações dão nomes a constantes inteiras. O alinhamento e o preenchimento (padding) afetam o tamanho das estruturas em memória.' },
      { name: 'Funções, passagem de parâmetros e sobrecarga', explanation: 'Os argumentos passam por valor, por ponteiro ou por referência, com custos e efeitos diferentes. O C++ permite sobrecarga de funções (mesmo nome, assinaturas diferentes) e argumentos por omissão. Compreender a passagem por referência evita cópias desnecessárias.' },
      { name: 'Orientação a objetos em C++', explanation: 'As classes encapsulam dados e comportamento, com controlo de acesso (public, private, protected). Herança, polimorfismo e funções virtuais permitem desenhar hierarquias. Os destrutores e a regra dos três/cinco gerem corretamente os recursos.' },
      { name: 'A biblioteca padrão e a STL', explanation: 'A STL oferece contentores (vector, map, set), iteradores e algoritmos (sort, find). Os contentores gerem a memória automaticamente e devem preferir-se às estruturas manuais. Os templates permitem código genérico e reutilizável.' },
      { name: 'C++ moderno', explanation: 'O C++11 e versões seguintes trouxeram move semantics, lambdas, auto, gestão automática de memória com unique_ptr e shared_ptr, e concorrência na biblioteca padrão. Escrever C++ moderno reduz erros de memória e torna o código mais seguro.' },
      { name: 'Compilação, ligação e depuração', explanation: 'O código passa por pré-processamento, compilação em objetos e ligação num executável. Ferramentas como gdb, valgrind e sanitizers detetam fugas, acessos inválidos e condições de corrida. Compreender o processo de build é essencial para resolver erros de ligação.' }
    ],
    quiz: [
      { question: 'Onde são guardadas as variáveis locais de uma função?', options: ['Na stack', 'Na heap', 'No disco', 'No registo do processador apenas'], answer: 0, explanation: 'As variáveis locais vivem na stack, que é gerida automaticamente.' },
      { question: 'O que é uma fuga de memória?', options: ['Memória alocada que nunca é libertada', 'Um erro de compilação', 'Uma variável não inicializada', 'Um tipo de ponteiro'], answer: 0, explanation: 'Acontece quando se aloca memória e se perde a referência sem a libertar.' },
      { question: 'Para que serve um ponteiro inteligente em C++ moderno?', options: ['Gerir automaticamente a memória alocada', 'Acelerar o compilador', 'Criar threads', 'Substituir a STL'], answer: 0, explanation: 'unique_ptr e shared_ptr libertam a memória automaticamente, evitando fugas.' }
    ]
  },
  {
    id: 'java',
    title: 'Java',
    keys: ['java', 'jvm', 'spring', 'spring boot', 'kotlin nao', 'orientacao a objetos java', 'maven', 'gradle'],
    summary: 'Aprender Java e o ecossistema JVM: orientação a objetos, coleções, exceções, generics, concorrência, Spring e construção de aplicações robustas.',
    topics: [
      { name: 'A JVM e a portabilidade', explanation: 'O Java compila para bytecode que corre numa máquina virtual (JVM), o que dá o lema "escreve uma vez, corre em qualquer lado". A JVM faz compilação just-in-time e gestão automática de memória. Isto troca um pouco de desempenho por segurança e portabilidade.' },
      { name: 'Tipos, classes e objetos', explanation: 'Java é estaticamente tipada e orientada a objetos: quase tudo vive dentro de classes. Os tipos primitivos (int, double, boolean) e os seus invólucros (Integer, Double) coexistem com autoboxing. Os modificadores de acesso controlam a visibilidade.' },
      { name: 'Herança, interfaces e polimorfismo', explanation: 'A herança reutiliza comportamento de uma superclasse; as interfaces definem contratos que as classes implementam. O polimorfismo permite tratar objetos de tipos diferentes pela mesma interface. As classes abstratas combinam comportamento e contrato.' },
      { name: 'Coleções e genéricos', explanation: 'O framework de coleções oferece List, Set, Map e Queue com implementações como ArrayList, HashSet e HashMap. Os genéricos dão segurança de tipos em tempo de compilação. Escolher a coleção certa determina o desempenho e a semântica do código.' },
      { name: 'Exceções e tratamento de erros', explanation: 'As exceções verificadas obrigam a tratar ou declarar; as não verificadas indicam erros de programação. try, catch, finally e try-with-resources estruturam o tratamento. Não capturar exceções silenciosamente é uma boa prática fundamental.' },
      { name: 'Strings, imutabilidade e igualdade', explanation: 'As strings são imutáveis, pelo que concatenações repetidas criam muitos objetos; usa-se StringBuilder. A diferença entre == (identidade) e equals (conteúdo) é uma fonte clássica de bugs. Implementar corretamente equals e hashCode é essencial para usar coleções.' },
      { name: 'Concorrência e threads', explanation: 'Java suporta concorrência com threads, o executor framework e coleções concorrentes. Sincronização e locks evitam condições de corrida, mas introduzem bloqueios. As estruturas de dados concorrentes e as variáveis atómicas reduzem a necessidade de sincronização manual.' },
      { name: 'Streams e programação funcional', explanation: 'A API de streams processa coleções de forma declarativa com map, filter, reduce e collect. As lambdas e as referências a métodos tornam o código mais conciso. Os streams são preguiçosos e podem ser paralelizados, com cuidados de desempenho.' },
      { name: 'Ferramentas: Maven, Gradle e testes', explanation: 'Maven e Gradle gerem dependências e automatizam a construção. O JUnit é o padrão para testes unitários e o Mockito para simular dependências. Um processo de build bem definido garante reprodutibilidade.' },
      { name: 'Spring e o desenvolvimento de serviços', explanation: 'O Spring Boot simplifica a criação de serviços web com injeção de dependências e configuração automática. Anotações ligam rotas, componentes e repositórios. É o ecossistema dominante para aplicações Java empresariais e APIs.' }
    ],
    quiz: [
      { question: 'Porque o Java é considerado portável?', options: ['Porque compila para bytecode que corre na JVM', 'Porque só corre no Windows', 'Porque não tem tipos', 'Porque usa ponteiros'], answer: 0, explanation: 'A JVM executa o bytecode em qualquer plataforma suportada.' },
      { question: 'Qual é a diferença entre == e equals para objetos?', options: ['== compara referências e equals compara conteúdo', 'São idênticos', 'equals compara referências', '== só funciona com números'], answer: 0, explanation: '== verifica se é o mesmo objeto; equals verifica igualdade de conteúdo.' },
      { question: 'O que caracteriza uma exceção verificada em Java?', options: ['Obriga a tratá-la ou declará-la', 'Nunca pode ocorrer', 'É ignorada pelo compilador', 'Só existe em threads'], answer: 0, explanation: 'As exceções verificadas obrigam o programador a tratá-las explicitamente.' }
    ]
  },
  {
    id: 'csharp',
    title: 'C# e .NET',
    keys: ['c#', 'csharp', '.net', 'dotnet', 'asp.net', 'unity c#', 'linq', 'visual studio'],
    summary: 'Aprender C# e a plataforma .NET: tipos, orientação a objetos, LINQ, async/await, ASP.NET Core e construção de aplicações e jogos.',
    topics: [
      { name: 'A plataforma .NET', explanation: 'O .NET é uma plataforma que corre em Windows, Linux e macOS, com um runtime comum e um vasto conjunto de bibliotecas. O C# é a linguagem principal. O código compila para uma linguagem intermédia executada pela máquina virtual .NET, com gestão automática de memória.' },
      { name: 'Tipos, valor e referência', explanation: 'O C# distingue tipos de valor (struct, int, bool) de tipos de referência (class, string, arrays). Os tipos de valor são copiados ao serem atribuídos; os de referência partilham o mesmo objeto. Compreender esta diferença evita alterações inesperadas.' },
      { name: 'Classes, propriedades e interfaces', explanation: 'As classes encapsulam estado e comportamento, com propriedades que controlam o acesso a campos. As interfaces definem contratos e suportam polimorfismo. Os modificadores de acesso e os membros estáticos completam o modelo.' },
      { name: 'Coleções e genéricos', explanation: 'A biblioteca oferece List, Dictionary, HashSet, Queue e Stack genéricos, com segurança de tipos. As interfaces IEnumerable e ICollection permitem trabalhar com qualquer coleção. Escolher a coleção adequada melhora o desempenho e a clareza.' },
      { name: 'LINQ', explanation: 'O LINQ permite consultar coleções, bases de dados e XML com uma sintaxe uniforme e declarativa. Operadores como Where, Select, OrderBy e GroupBy compõem consultas de forma legível. A execução é adiada até a consulta ser materializada.' },
      { name: 'Programação assíncrona com async/await', explanation: 'async e await simplificam a escrita de código assíncrono, libertando a thread durante operações de entrada e saída. As tarefas (Task) representam operações em curso. Compreender a diferença entre concorrência e paralelismo evita bloqueios e bugs.' },
      { name: 'Exceções e gestão de recursos', explanation: 'As exceções tratam-se com try, catch e finally. A instrução using garante a libertação de recursos que implementam IDisposable. Capturar exceções específicas e não esconder erros são práticas essenciais.' },
      { name: 'Delegados, eventos e expressões lambda', explanation: 'Os delegados são referências a métodos; os eventos são delegados que notificam subscritores. As expressões lambda tornam os callbacks concisos. Este modelo sustenta o LINQ e a programação orientada a eventos, como nas interfaces gráficas e nos jogos.' },
      { name: 'ASP.NET Core', explanation: 'O ASP.NET Core é um framework web leve e multiplataforma para criar APIs e sites. A injeção de dependências e o encaminhamento por atributos organizam o código. É usado em serviços web, microserviços e aplicações empresariais.' },
      { name: 'Ferramentas e testes', explanation: 'O Visual Studio e o VS Code são os ambientes mais usados. O NuGet gere pacotes e o xUnit ou NUnit testam o código. A depuração integrada e as ferramentas de análise tornam o desenvolvimento mais produtivo.' }
    ],
    quiz: [
      { question: 'Qual é a diferença entre um struct e uma class em C#?', options: ['O struct é tipo de valor e a class é tipo de referência', 'São iguais', 'A class é sempre mais rápida', 'O struct não tem campos'], answer: 0, explanation: 'Structs são copiados por valor; classes são partilhadas por referência.' },
      { question: 'Para que serve o LINQ?', options: ['Consultar coleções e dados com sintaxe uniforme', 'Compilar para binário', 'Criar interfaces gráficas', 'Gerir a memória'], answer: 0, explanation: 'O LINQ permite consultas declarativas sobre coleções, bases de dados e XML.' },
      { question: 'O que faz a palavra-chave await?', options: ['Espera o resultado de uma tarefa sem bloquear a thread', 'Termina o programa', 'Cria uma nova thread', 'Apaga memória'], answer: 0, explanation: 'await suspende o método de forma assíncrona até a tarefa concluir.' }
    ]
  }
]
