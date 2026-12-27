export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'Qual é a diferença fundamental entre rasterização e traçado de raios?',
    opts: [
      'A rasterização projeta triângulos e preenche pixels; o traçado segue o caminho da luz',
      'São exatamente a mesma técnica com nomes diferentes',
      'O traçado de raios é sempre mais rápido',
      'A rasterização só funciona em 2D'
    ],
    ans: 0,
    hint: 'Uma percorre a geometria; a outra percorre os raios de luz.',
    why: 'A rasterização projeta a geometria no ecrã e preenche os pixels, sendo ideal para tempo real. O traçado de raios lança raios da câmara e simula reflexões e sombras com realismo, mas a custo computacional muito superior.'
  },
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'No pipeline gráfico, qual shader decide a cor final de cada pixel?',
    opts: [
      'O shader de fragmentos (fragment shader)',
      'O shader de vértices (vertex shader)',
      'O shader de geometria',
      'O shader de computação'
    ],
    ans: 0,
    why: 'O vertex shader posiciona os vértices; o fragment shader corre para cada fragmento e decide a cor final, sendo o local dos cálculos de iluminação e textura.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [2],
    q: 'A multiplicação de matrizes de transformação é comutativa, pelo que a ordem das transformações não importa.',
    ansBool: false,
    why: 'Falso. A multiplicação de matrizes não é comutativa: rodar e depois transladar é diferente de transladar e depois rodar. A ordem das transformações é determinante no resultado.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'No modelo de iluminação de Phong, quais são as componentes somadas?',
    opts: [
      'Ambiente',
      'Difusa',
      'Especular',
      'Térmica'
    ],
    ansMulti: [0, 1, 2],
    why: 'O modelo de Phong combina luz ambiente (base constante), difusa (depende do ângulo à superfície) e especular (reflexos direcionais). Não existe componente "térmica" na iluminação clássica.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Para que servem os mipmaps numa textura?',
    opts: [
      'Guardar versões de resolução reduzida para evitar aliasing a grande distância',
      'Aumentar a resolução da textura original',
      'Comprimir a textura sem perdas',
      'Guardar o canal alfa separadamente'
    ],
    ans: 0,
    hint: 'Ajudam quando a textura aparece pequena no ecrã.',
    why: 'Os mipmaps são cadeias de versões reduzidas da textura. Ao escolher o nível adequado à distância, reduzem o aliasing e o consumo de largura de banda da memória gráfica.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'Qual é a função do depth buffer (z-buffer)?',
    opts: [
      'Guardar a profundidade do fragmento mais próximo para decidir a visibilidade',
      'Guardar as cores das texturas',
      'Compilar os shaders',
      'Calcular as animações'
    ],
    ans: 0,
    why: 'O depth buffer guarda, por pixel, a profundidade do fragmento mais próximo da câmara. Assim, fragmentos mais distantes são descartados, resolvendo a visibilidade sem ordenar toda a geometria.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [7],
    q: 'Uma malha 3D é composta por vértices, arestas e ______.',
    accept: ['faces', 'face', 'triangulos', 'triângulos', 'poligonos', 'polígonos'],
    why: 'Uma malha é formada por vértices ligados por arestas que delimitam faces, tipicamente triângulos. A GPU processa quase sempre triângulos por serem sempre planos e convexos.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [5],
    q: 'Quais destes efeitos são típicos de pós-processamento aplicado após renderizar a cena?',
    opts: [
      'Bloom',
      'Desfoque de movimento (motion blur)',
      'Vinheta e correção de cor',
      'Cálculo das normais dos vértices'
    ],
    ansMulti: [0, 1, 2],
    why: 'Bloom, motion blur, vinheta e correção de cor aplicam-se à imagem final, depois de a cena estar renderizada. O cálculo das normais dos vértices faz parte da preparação da geometria, não do pós-processamento.'
  },
  {
    t: 'single',
    d: 3,
    topics: [5],
    q: 'Os shaders programáveis são escritos tipicamente em:',
    opts: [
      'GLSL, HLSL ou WGSL',
      'SQL e PL/pgSQL',
      'JSON e YAML',
      'Bash e PowerShell'
    ],
    ans: 0,
    why: 'GLSL (OpenGL/Vulkan), HLSL (DirectX) e WGSL (WebGPU) são as linguagens de shader. Permitem efeitos personalizados como água, fogo e distorção, correndo em paralelo na GPU.'
  },
  {
    t: 'code',
    d: 3,
    topics: [2],
    q: 'Que coordenada resulta de aplicar esta transformação 2D a um ponto?',
    code: 'const escala = 2\nconst ponto = [3, 4]\nconst resultado = [ponto[0] * escala, ponto[1] * escala]',
    opts: ['[6, 8]', '[5, 6]', '[3, 4]', '[1.5, 2]'],
    ans: 0,
    hint: 'Multiplica cada componente pelo fator de escala.',
    why: 'Uma escala uniforme de fator 2 multiplica cada componente: [3*2, 4*2] = [6, 8]. As escalas não uniformes usariam fatores diferentes por eixo.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [8],
    q: 'O overdraw ocorre quando o mesmo pixel é pintado várias vezes no mesmo frame.',
    ansBool: true,
    why: 'Verdadeiro. O overdraw desperdiça largura de banda e poder de processamento. Reduzi-lo, desenhando da frente para trás e descartando o que está oculto, melhora o desempenho.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'Qual é a diferença essencial entre o modelo de Phong e o de Blinn-Phong?',
    opts: [
      'O Blinn-Phong usa o vetor intermédio (halfway) para o termo especular, sendo mais estável',
      'O Blinn-Phong não tem componente difusa',
      'O Phong só funciona em 2D',
      'São idênticos em todos os casos'
    ],
    ans: 0,
    why: 'O Blinn-Phong substitui o vetor de reflexão pelo vetor intermédio entre a direção da luz e a da vista, o que evita artefactos quando o ângulo rasante e é mais eficiente.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [9],
    q: 'Quais destas medidas reduzem o custo de renderização?',
    opts: [
      'Reduzir o overdraw e agrupar draw calls',
      'Usar compressão de texturas',
      'Limitar o número de luzes dinâmicas',
      'Aumentar a resolução para o máximo possível'
    ],
    ansMulti: [0, 1, 2],
    why: 'Agrupar draw calls, comprimir texturas e limitar luzes dinâmicas reduzem trabalho na CPU e GPU. Aumentar a resolução faz o contrário: multiplica os fragmentos a processar.'
  },
  {
    t: 'single',
    d: 3,
    topics: [6],
    q: 'O problema do z-fighting deve-se a:',
    opts: [
      'Precisão insuficiente do depth buffer para distinguir superfícies quase coincidentes',
      'Texturas com resolução excessiva',
      'Shaders mal compilados',
      'Falta de memória RAM do sistema'
    ],
    ans: 0,
    why: 'Quando duas superfícies têm profundidades quase iguais, a precisão do depth buffer não as distingue e surge cintilação. Mitiga-se aumentando a separação ou ajustando os planos near e far de recorte.'
  },
  {
    t: 'order',
    d: 3,
    topics: [1],
    q: 'Ordena as etapas principais do pipeline gráfico de rasterização.',
    items: [
      'Transformação dos vértices no vertex shader',
      'Montagem de primitivas (triângulos)',
      'Rasterização em fragmentos',
      'Execução do fragment shader e teste de profundidade'
    ],
    why: 'Os vértices são transformados, agrupados em primitivas, convertidos em fragmentos e, por fim, coloridos e testados contra o depth buffer. Esta sequência define como a geometria se torna pixels.'
  }
]
