export default [
  {
    t: 'single',
    d: 1,
    topics: [2],
    q: 'O que guarda um ponteiro em C?',
    opts: [
      'Um endereço de memória',
      'O valor de uma variável inteira',
      'Uma cópia da string',
      'O tamanho total do programa'
    ],
    ans: 0,
    hint: 'Um ponteiro aponta para onde algo está, não para o que é.',
    why: 'Um ponteiro guarda o endereço de memória de outra variável. Permite acesso indireto e aritmética de ponteiros, mas um ponteiro inválido corrompe memória e causa falhas difíceis de depurar.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [3],
    q: 'Em C, a memória alocada com malloc tem de ser libertada manualmente com free.',
    ansBool: true,
    why: 'Verdadeiro. O C não tem recolha automática de lixo: a memória da heap alocada com malloc é libertada explicitamente com free. Esquecer-se gera fugas de memória.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'O que representa a representação em complemento para dois de um número inteiro?',
    opts: [
      'Uma forma de representar inteiros com sinal, onde o bit mais significativo indica o sinal',
      'A conversão de inteiros em vírgula flutuante',
      'Uma técnica de compressão de dados',
      'Um tipo de ponteiro'
    ],
    ans: 0,
    why: 'O complemento para dois é o formato padrão dos inteiros com sinal: o bit mais alto indica o sinal e a aritmética funciona sem casos especiais. Explica comportamentos como o overflow de inteiros.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas são fontes comuns de erros de memória em C?',
    opts: [
      'Acessos fora dos limites de um array',
      'Uso de memória depois de a libertar (use after free)',
      'Fugas de memória por falta de free',
      'Declarar variáveis locais na stack'
    ],
    ansMulti: [0, 1, 2],
    why: 'Acessos fora dos limites, uso após libertação e fugas são as falhas clássicas em C. Declarar variáveis locais na stack é normal e correto, não um erro.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Qual é a diferença entre uma struct e uma union em C?',
    opts: [
      'A struct guarda todos os campos em memória separada; a union partilha a mesma memória entre eles',
      'A union guarda todos os campos e a struct apenas um',
      'São sinónimos',
      'A struct só aceita inteiros'
    ],
    ans: 0,
    hint: 'Pensa em quanto espaço cada uma ocupa.',
    why: 'Numa struct, cada campo tem o seu espaço e todos coexistem. Numa union, os campos sobrepõem-se na mesma memória, pelo que só um é válido de cada vez — útil para poupar espaço.'
  },
  {
    t: 'code',
    d: 2,
    topics: [5],
    q: 'O que imprime este código C?',
    code: 'void inc(int x) { x = x + 1; }\nint main() {\n  int a = 5;\n  inc(a);\n  printf("%d", a);\n}',
    opts: ['5', '6', '0', 'Dá erro de compilação'],
    ans: 0,
    hint: 'Em C, os argumentos passam por valor por omissão.',
    why: 'A passagem é por valor: a função recebe uma cópia de a. Alterar x dentro de inc não afeta a variável original, logo imprime 5. Para alterar seria preciso passar um ponteiro.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [3],
    q: 'A memória alocada dinamicamente em C++ com new deve ser libertada com ______.',
    accept: ['delete', 'delete[]'],
    why: 'O par new/delete (e new[]/delete[]) gere a memória da heap em C++. Misturar malloc com delete ou esquecer o delete provoca comportamento indefinido ou fugas.'
  },
  {
    t: 'single',
    d: 2,
    topics: [7],
    q: 'Qual contentor da STL oferece acesso por índice em tempo constante e crescimento dinâmico?',
    opts: ['vector', 'list', 'map', 'stack'],
    ans: 0,
    why: 'O vector é um array dinâmico contíguo: o acesso por índice é O(1) e o crescimento é amortizado. A list é uma lista ligada sem acesso por índice direto.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destas características pertencem ao C++ moderno (C++11 e seguintes)?',
    opts: [
      'Ponteiros inteligentes como unique_ptr e shared_ptr',
      'Move semantics para evitar cópias desnecessárias',
      'Expressões lambda',
      'Recolha automática de lixo obrigatória'
    ],
    ansMulti: [0, 1, 2],
    why: 'O C++ moderno trouxe ponteiros inteligentes, move semantics e lambdas, reduzindo erros de memória e melhorando o desempenho. Não existe recolha de lixo obrigatória; a gestão é determinística.'
  },
  {
    t: 'single',
    d: 3,
    topics: [3],
    q: 'Quando se usa new[] para alocar um array, como se liberta corretamente?',
    opts: ['Com delete[]', 'Com delete', 'Com free', 'Não é preciso libertar'],
    ans: 0,
    why: 'O new[] tem de ser emparelhado com delete[] para que os destrutores de todos os elementos sejam chamados. Usar delete simples em vez de delete[] é comportamento indefinido.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [9],
    q: 'O valgrind é uma ferramenta que ajuda a detetar fugas de memória e acessos inválidos em programas C/C++.',
    ansBool: true,
    why: 'Verdadeiro. O valgrind e os sanitizers (AddressSanitizer, UBSan) detetam fugas, acessos fora dos limites e condições de corrida, sendo essenciais na depuração de C e C++.'
  },
  {
    t: 'single',
    d: 3,
    topics: [6],
    q: 'Porque é que o destrutor de uma classe base deve ser virtual em C++?',
    opts: [
      'Para garantir que o destrutor da classe derivada é chamado ao eliminar via ponteiro base',
      'Para tornar a classe abstrata',
      'Para impedir a herança',
      'Para acelerar a compilação'
    ],
    ans: 0,
    why: 'Se o destrutor da base não for virtual e se eliminar um objeto derivado através de um ponteiro para a base, o destrutor derivado não é chamado, causando fugas e recursos não libertados.'
  },
  {
    t: 'order',
    d: 3,
    topics: [9],
    q: 'Ordena as etapas da transformação de código C num executável.',
    items: [
      'Pré-processamento (incluir cabeçalhos, expandir macros)',
      'Compilação para código objeto',
      'Ligação dos objetos e bibliotecas',
      'Produção do executável final'
    ],
    why: 'O pré-processador expande macros e inclui cabeçalhos; o compilador gera código objeto; o linker junta os objetos e bibliotecas; por fim produz-se o executável. Erros de ligação surgem nesta última fase.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [7],
    q: 'Quais destas operações a STL oferece sobre contentores?',
    opts: [
      'Ordenação com std::sort',
      'Procura com std::find',
      'Iteração com iteradores',
      'Gestão automática de memória dos contentores'
    ],
    ansMulti: [0, 1, 2, 3],
    why: 'A STL combina contentores, iteradores e algoritmos. Os contentores gerem a própria memória, o que reduz a necessidade de gestão manual e evita muitas classes de erros.'
  },
  {
    t: 'code',
    d: 3,
    topics: [5],
    q: 'O que é impresso?',
    code: 'int a = 10;\nint* p = &a;\n*p = 20;\nprintf("%d", a);',
    opts: ['20', '10', '0', 'Endereço de a'],
    ans: 0,
    hint: 'O * desreferencia o ponteiro e escreve no local apontado.',
    why: 'p guarda o endereço de a. Ao escrever *p = 20, alteramos o valor no endereço apontado, ou seja, a própria variável a. Por isso imprime 20.'
  }
]
