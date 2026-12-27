export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'O que descreve a notação Big O?',
    opts: [
      'Como o tempo ou a memória crescem com o tamanho da entrada, ignorando constantes',
      'O tempo exato em segundos que um algoritmo demora',
      'O número de linhas de código',
      'A linguagem de programação usada'
    ],
    ans: 0,
    hint: 'Preocupa-se com a tendência de crescimento, não com valores exatos.',
    why: 'A notação Big O descreve o crescimento assintótico do custo com o tamanho da entrada, ignorando fatores constantes e termos menores. Permite comparar algoritmos independentemente do hardware.'
  },
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'Qual é a complexidade de aceder a um elemento de um array pelo seu índice?',
    opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    ans: 0,
    why: 'O acesso por índice é constante porque a posição em memória se calcula diretamente a partir do endereço base e do tamanho do elemento, sem percorrer o array.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'Qual é a complexidade média de procura numa tabela de hash bem dimensionada?',
    opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    ans: 0,
    hint: 'A função de hash calcula diretamente a posição.',
    why: 'Com uma boa função de hash e fator de carga controlado, a procura é constante em média. No pior caso, com muitas colisões, degrada para O(n).'
  },
  {
    t: 'bool',
    d: 2,
    topics: [5],
    q: 'O mergesort é um algoritmo de ordenação estável.',
    ansBool: true,
    why: 'Verdadeiro. O mergesort preserva a ordem relativa de elementos iguais, o que é essencial quando se ordena por vários critérios. O quicksort típico não é estável.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [4],
    q: 'Quais destas afirmações sobre árvores binárias de procura são verdadeiras?',
    opts: [
      'Cada nó tem valores menores à esquerda e maiores à direita',
      'A procura é O(log n) se a árvore estiver equilibrada',
      'Uma árvore degenerada comporta-se como uma lista ligada',
      'A inserção é sempre O(1)'
    ],
    ansMulti: [0, 1, 2],
    why: 'A propriedade de ordenação permite procura logarítmica quando equilibrada. Se degenerar numa linha, a procura passa a linear. A inserção é O(log n) em média, não O(1).'
  },
  {
    t: 'code',
    d: 2,
    topics: [6],
    q: 'Quantas comparações faz, no máximo, esta pesquisa binária para encontrar 7 num array de 8 elementos ordenados?',
    code: 'const arr = [1, 3, 5, 7, 9, 11, 13, 15]\nfunction busca(a, alvo) {\n  let lo = 0, hi = a.length - 1, c = 0\n  while (lo <= hi) {\n    c++\n    const mid = (lo + hi) >> 1\n    if (a[mid] === alvo) return c\n    if (a[mid] < alvo) lo = mid + 1\n    else hi = mid - 1\n  }\n  return c\n}',
    opts: ['3', '8', '1', '4'],
    ans: 0,
    hint: 'Cada passo descarta metade do espaço restante.',
    why: 'Com 8 elementos, a pesquisa binária descarta metade em cada passo: testa o meio, depois um quarto e por fim o elemento. O log2(8) é 3, logo no máximo 3 comparações.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [2],
    q: 'Uma estrutura que segue a ordem LIFO (último a entrar, primeiro a sair) chama-se ______.',
    accept: ['pilha', 'stack', 'pilhagem'],
    why: 'A pilha (stack) segue LIFO: o último elemento inserido é o primeiro a sair. É usada na avaliação de expressões, no retrocesso e na gestão de chamadas de funções.'
  },
  {
    t: 'single',
    d: 3,
    topics: [8],
    q: 'Qual percurso de grafo encontra o caminho mais curto em número de arestas num grafo não ponderado?',
    opts: ['Procura em largura (BFS)', 'Procura em profundidade (DFS)', 'Ordenação topológica', 'Quicksort'],
    ans: 0,
    hint: 'Explora os nós por níveis de distância.',
    why: 'A BFS explora os nós nível a nível, pelo que o primeiro caminho encontrado até um nó é o mais curto em número de arestas. A DFS não dá essa garantia.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [9],
    q: 'Em que condições a programação dinâmica é aplicável?',
    opts: [
      'Quando o problema tem subproblemas sobrepostos',
      'Quando o problema tem subestrutura ótima',
      'Quando não há repetição de cálculos',
      'Quando o problema só se resolve por força bruta'
    ],
    ansMulti: [0, 1],
    why: 'A programação dinâmica brilha quando os subproblemas se repetem (guardam-se resultados) e a solução ótima se constrói a partir de soluções ótimas de subproblemas. Sem sobreposição, ganha pouco.'
  },
  {
    t: 'single',
    d: 3,
    topics: [7],
    q: 'Qual é a principal diferença entre divisão para conquistar e programação dinâmica?',
    opts: [
      'A divisão para conquistar resolve subproblemas independentes; a dinâmica lida com subproblemas sobrepostos',
      'A programação dinâmica é sempre mais lenta',
      'A divisão para conquistar não usa recursão',
      'São exatamente iguais'
    ],
    ans: 0,
    why: 'Na divisão para conquistar, os subproblemas são independentes e resolvem-se separadamente (mergesort). Na programação dinâmica, os subproblemas sobrepõem-se e os resultados intermédios são memorizados.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [5],
    q: 'O pior caso do quicksort é O(n²), apesar de a média ser O(n log n).',
    ansBool: true,
    why: 'Verdadeiro. O quicksort degenera em O(n²) quando o pivô divide o array de forma muito desequilibrada, por exemplo com dados já ordenados. Mitiga-se com escolha aleatória do pivô.'
  },
  {
    t: 'order',
    d: 3,
    topics: [5],
    q: 'Ordena, do mais rápido ao mais lento, o crescimento destas complexidades para n grande.',
    items: [
      'O(1)',
      'O(log n)',
      'O(n)',
      'O(n log n)',
      'O(n²)'
    ],
    why: 'A ordem de crescimento crescente é constante, logarítmica, linear, linearítmica e quadrática. A diferença só se torna dramática para n grande, mas é aí que a escolha do algoritmo decide.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'Porque é caro inserir um elemento no meio de um array?',
    opts: [
      'Porque é preciso deslocar todos os elementos seguintes',
      'Porque o array não tem tamanho fixo',
      'Porque o acesso por índice deixa de funcionar',
      'Porque a memória é libertada'
    ],
    ans: 0,
    why: 'Num array contíguo, abrir espaço no meio obriga a mover os elementos seguintes, o que é O(n). É por isso que as listas ligadas ou os buffers dinâmicos são preferíveis em inserções frequentes.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [2],
    q: 'Quais destas estruturas oferecem inserção e remoção eficientes em ambas as extremidades?',
    opts: [
      'Deque (fila de duas extremidades)',
      'Lista duplamente ligada com referências às pontas',
      'Pilha simples',
      'Fila simples (FIFO)'
    ],
    ansMulti: [0, 1],
    why: 'O deque e a lista duplamente ligada com referências às pontas permitem inserir e remover em O(1) nas duas extremidades. A pilha só opera numa ponta e a fila simples nas duas opostas, mas de forma restrita.'
  },
  {
    t: 'code',
    d: 3,
    topics: [8],
    q: 'Que estrutura de dados é a mais adequada para esta situação?',
    code: 'Precisas de responder repetidamente a: "já visitei este nó?" durante um percurso de um grafo com milhões de nós.',
    opts: [
      'Um conjunto (set) ou tabela de hash',
      'Uma lista ordenada com pesquisa binária',
      'Uma matriz de adjacência',
      'Uma pilha'
    ],
    ans: 0,
    why: 'Testar pertença em tempo médio constante é o trabalho de um set/tabela de hash. Uma lista ordenada implicaria O(log n) por consulta e ordenação constante; a matriz de adjacência seria enorme.'
  }
]
