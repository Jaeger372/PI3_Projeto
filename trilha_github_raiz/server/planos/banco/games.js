export default [
  {
    t: 'single',
    d: 1,
    topics: [0, 1],
    q: 'Num game loop, porque se multiplica a velocidade pelo delta time?',
    opts: [
      'Para o movimento ficar independente da taxa de frames',
      'Para aumentar a resolução do ecrã',
      'Para reduzir o número de polígonos',
      'Para desativar a física em máquinas lentas'
    ],
    ans: 0,
    hint: 'Pensa no que acontece se um computador fizer 30 e outro 144 frames por segundo.',
    why: 'O delta time é o tempo decorrido desde o frame anterior. Ao multiplicar a velocidade por ele, um objeto percorre a mesma distância por segundo quer o jogo corra a 30 ou a 144 FPS. Sem isto, o jogo seria mais rápido nas máquinas mais potentes.'
  },
  {
    t: 'single',
    d: 1,
    topics: [0, 1],
    q: 'Quais são, pela ordem correta, as três fases típicas de um game loop?',
    opts: [
      'Ler entrada, atualizar a simulação, renderizar',
      'Renderizar, ler entrada, gravar o jogo',
      'Comprimir assets, atualizar, carregar',
      'Calcular colisões, desenhar, sair'
    ],
    ans: 0,
    hint: 'Primeiro recolhes o que o jogador fez, depois avanças o mundo, por fim desenhas.',
    why: 'O ciclo canónico é entrada, atualização e renderização, repetido continuamente. Alterar esta ordem produz artefactos: desenhar antes de atualizar mostra o estado do frame anterior.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Qual estrutura é a mais adequada para detetar colisões entre caixas alinhadas aos eixos (AABB)?',
    opts: [
      'Comparar os intervalos de cada eixo e verificar se se sobrepõem',
      'Calcular o produto vetorial entre os centros',
      'Converter as caixas em esferas',
      'Ordenar os objetos por nome'
    ],
    ans: 0,
    hint: 'Duas caixas alinhadas aos eixos colidem se, em todos os eixos, os intervalos se intersetarem.',
    why: 'A deteção AABB resolve-se verificando a sobreposição dos intervalos mínimos e máximos em x, y e z. É barata e suficiente para a maioria dos jogos; só quando há rotações é preciso o teorema do eixo separador (SAT).'
  },
  {
    t: 'bool',
    d: 2,
    topics: [5],
    q: 'Reduzir o número de draw calls melhora o desempenho de renderização.',
    ansBool: true,
    why: 'Verdadeiro. Cada draw call tem custo de CPU para preparar o estado da GPU. Agrupar objetos que partilham material (batching) reduz esse custo e é uma das otimizações mais eficazes.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [4],
    q: 'Quais destas são estratégias válidas para otimizar a deteção de colisões num jogo com muitos objetos?',
    opts: [
      'Usar uma broad phase com grelha ou quadtree antes da broad/narrow phase',
      'Fazer a verificação exata AABB entre todos os pares possíveis em cada frame',
      'Descartar pares com caixas delimitadoras antes de testar a geometria exata',
      'Ordenar os objetos por proximidade para reduzir comparações'
    ],
    ansMulti: [0, 2],
    why: 'A broad phase (grelha, quadtree, árvore BVH) reduz o número de pares testados, e descartar pares com caixas delimitadoras antes do teste exato poupa cálculos. Testar todos os pares (O(n²)) não escala com muitos objetos.'
  },
  {
    t: 'code',
    d: 2,
    topics: [6],
    q: 'O que é mostrado no ecrã?',
    code: 'const t = 0.5\nconst x = lerp(0, 100, t)\nreturn Math.round(x)',
    opts: ['50', '0', '100', '150'],
    ans: 0,
    hint: 'A interpolação linear com t=0.5 devolve o ponto médio.',
    why: 'lerp(a, b, t) = a + (b - a) * t. Com a=0, b=100 e t=0.5, o resultado é 50, o ponto médio entre os dois valores.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [5],
    q: 'A técnica de reutilizar objetos já criados em vez de os destruir e recriar chama-se object ______.',
    accept: ['pooling', 'pool', 'pools'],
    why: 'O object pooling mantém uma reserva de objetos reutilizáveis, evitando alocações frequentes e a pressão sobre a recolha de lixo, que causa picos de stutter.'
  },
  {
    t: 'single',
    d: 2,
    topics: [8],
    q: 'Que algoritmo é o mais indicado para um NPC calcular o caminho mais curto num mapa com custos variáveis?',
    opts: ['A*', 'Bubble sort', 'CRC32', 'Base64'],
    ans: 0,
    hint: 'Combina o custo já percorrido com uma estimativa do que falta percorrer.',
    why: 'O A* explora os nós por ordem de f(n) = g(n) + h(n), juntando o custo real percorrido à heurística de distância restante. É ótimo e muito mais eficiente do que uma procura cega.'
  },
  {
    t: 'single',
    d: 2,
    topics: [8],
    q: 'Uma máquina de estados finita para um inimigo serve sobretudo para:',
    opts: [
      'Modelar comportamentos distintos com transições claras entre eles',
      'Calcular a física dos projéteis',
      'Comprimir as texturas do cenário',
      'Sincronizar o áudio com o vídeo'
    ],
    ans: 0,
    why: 'Uma máquina de estados define estados (patrulhar, perseguir, atacar) e as condições de transição entre eles. É simples de depurar e suficiente para a maioria dos comportamentos de NPC.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [9],
    q: 'Quais destas medidas aliviam o custo por frame num jogo com muitas instâncias?',
    opts: [
      'Instanced rendering para desenhar milhares de cópias numa só chamada',
      'Frustum culling para ignorar o que está fora da vista',
      'Níveis de detalhe (LOD) que usam malhas mais simples ao longe',
      'Desenhar tudo com materiais distintos para cada objeto'
    ],
    ansMulti: [0, 1, 2],
    why: 'Instancing, frustum culling e LOD reduzem trabalho na CPU e na GPU. Usar um material distinto por objeto faz o contrário: multiplica as draw calls e agrava o problema.'
  },
  {
    t: 'single',
    d: 3,
    topics: [3],
    q: 'Qual operação de vetores dá o cosseno do ângulo entre duas direções unitárias?',
    opts: [
      'O produto escalar (dot product)',
      'O produto vetorial (cross product)',
      'A soma dos vetores',
      'O determinante da matriz identidade'
    ],
    ans: 0,
    hint: 'Para vetores unitários, dot(a,b) = cos(θ).',
    why: 'O produto escalar de dois vetores unitários é igual ao cosseno do ângulo entre eles. É a base para saber se algo está à frente, atrás ou de lado, e para calcular iluminação difusa.'
  },
  {
    t: 'order',
    d: 3,
    topics: [3],
    q: 'Ordena as transformações aplicadas a um vértice no pipeline clássico.',
    items: [
      'Coordenadas locais do modelo',
      'Espaço do mundo (matriz de modelo)',
      'Espaço da câmara (matriz de vista)',
      'Espaço de recorte (matriz de projeção)'
    ],
    why: 'O vértice parte do espaço local, é colocado no mundo pela matriz de modelo, passa para o espaço da câmara pela matriz de vista e é projetado pelo matriz de projeção. A ordem das multiplicações é essencial.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [7],
    q: 'A sensação tátil e imediata de controlar um jogo, feita de resposta rápida e feedback visual, chama-se game ______.',
    accept: ['feel', 'feeling'],
    why: 'O game feel é a qualidade da resposta ao input: aceleração, tremor de câmara, partículas e som de impacto. Vale mais para a diversão do que a fidelidade gráfica.'
  },
  {
    t: 'single',
    d: 3,
    topics: [5],
    q: 'Porque é que o z-fighting acontece em cenas 3D?',
    opts: [
      'Porque duas superfícies têm profundidades muito próximas e o buffer de profundidade não as distingue',
      'Porque a placa gráfica não tem memória suficiente',
      'Porque os shaders não compilam',
      'Porque o áudio está dessincronizado'
    ],
    ans: 0,
    why: 'O z-fighting surge quando a precisão do depth buffer não consegue distinguir duas superfícies quase à mesma distância, produzindo um padrão de cintilação. Resolve-se aumentando a separação ou ajustando os planos de recorte.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [1],
    q: 'Fixar a simulação a um passo de tempo fixo (fixed timestep) torna a física mais estável e reproduzível.',
    ansBool: true,
    why: 'Verdadeiro. Um passo fixo garante que a integração física se comporta da mesma forma independentemente da taxa de frames, evitando instabilidade e resultados não determinísticos.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [2],
    q: 'Quais destas afirmações sobre motores de jogo são corretas?',
    opts: [
      'A Unity usa C# como linguagem principal de scripting',
      'A Unreal usa C++ e Blueprints e é forte em 3D de alta fidelidade',
      'A Godot é de código aberto e leve',
      'Um motor de jogo obriga a usar sempre a mesma linguagem'
    ],
    ansMulti: [0, 1, 2],
    why: 'A Unity assenta em C#, a Unreal em C++ e Blueprints, e a Godot é open source com GDScript e C#. Um motor não impõe uma linguagem única; várias suportam mais do que uma.'
  },
  {
    t: 'code',
    d: 3,
    topics: [4],
    q: 'Duas caixas AABB definidas por (min, max) sobrepõem-se?',
    code: 'const a = { min: [0, 0], max: [10, 10] }\nconst b = { min: [8, 5], max: [20, 15] }\nconst overlap = a.max[0] > b.min[0] && a.max[1] > b.min[1] && b.max[0] > a.min[0] && b.max[1] > a.min[1]',
    opts: ['true', 'false', 'NaN', 'Dá erro de sintaxe'],
    ans: 0,
    hint: 'Verifica a sobreposição eixo a eixo.',
    why: 'No eixo x: 10 > 8 e 20 > 0, sobrepõem-se. No eixo y: 10 > 5 e 15 > 0, sobrepõem-se. Como há sobreposição nos dois eixos, as caixas colidem, logo o resultado é true.'
  },
  {
    t: 'single',
    d: 1,
    topics: [10],
    q: 'Antes de publicar um jogo, porque é essencial um processo de build automatizado?',
    opts: [
      'Para gerar versões reproduzíveis e consistentes por plataforma',
      'Para deixar o executável mais pesado',
      'Para eliminar a necessidade de testar',
      'Para evitar usar controlo de versões'
    ],
    ans: 0,
    why: 'Um build automatizado garante que cada versão é gerada da mesma forma e pode ser reproduzida, reduzindo erros manuais e permitindo entregar o mesmo resultado em várias plataformas.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [9],
    q: 'Que métricas são úteis para diagnosticar um jogo com stutter (engasgos)?',
    opts: [
      'Tempo por frame e sua variância, não apenas a média de FPS',
      'Tempo gasto na thread principal de lógica',
      'Número e duração das alocações de memória',
      'O tamanho do ficheiro de instalação'
    ],
    ansMulti: [0, 1, 2],
    why: 'O stutter vem de picos, por isso a variância do tempo por frame importa mais do que a média. Medir a thread de lógica e as alocações revela a origem. O tamanho da instalação não afeta o desempenho em execução.'
  }
]
