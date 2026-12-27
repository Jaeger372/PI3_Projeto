export default [
  {
    id: 'games',
    title: 'Desenvolvimento de Jogos',
    keys: ['jogos', 'jogo', 'game', 'games', 'gamedev', 'game dev', 'videojogos', 'videogame', 'unity', 'unreal', 'godot', 'game engine', 'motor de jogo', 'level design', 'game design', 'gameplay', '2d', '3d'],
    summary: 'Aprender a construir jogos de raiz: o game loop, matemática de vetores, física e colisões, renderização, animação, comportamento de NPCs e publicação.',
    topics: [
      { name: 'Como se estrutura um jogo', explanation: 'Um jogo é um programa que corre em ciclo, lê a entrada do jogador, atualiza o estado do mundo e desenha o resultado no ecrã. Ao contrário de uma aplicação normal, o estado muda dezenas de vezes por segundo e tem de responder em tempo real. A arquitetura típica separa a lógica de simulação da apresentação visual.' },
      { name: 'O game loop e a taxa de frames', explanation: 'O game loop repete continuamente três passos: ler entrada, atualizar a simulação e renderizar. A taxa de frames (FPS) indica quantas vezes isto acontece por segundo. Como o hardware varia, o movimento tem de ser independente do número de frames, o que se faz multiplicando velocidades pelo delta time (o tempo decorrido desde o frame anterior).' },
      { name: 'Motores de jogo: Unity, Unreal e Godot', explanation: 'Um motor de jogo reúne renderização, física, áudio e ferramentas de edição. A Unity usa C# e é popular em 2D e mobile; a Unreal usa C++ e Blueprints e domina o 3D de alta fidelidade; a Godot é leve e de código aberto, com GDScript e C#. A escolha depende do tipo de jogo, da equipa e do alvo.' },
      { name: 'Matemática de jogos: vetores e transformações', explanation: 'Posições, direções e velocidades representam-se com vetores. Operações como soma, produto escalar (dot) e produto vetorial (cross) resolvem problemas de orientação e ângulos. As transformações combinam translação, rotação e escala, e podem ser encadeadas em hierarquias entre objetos pai e filho.' },
      { name: 'Física, colisões e deteção de contactos', explanation: 'A física simula gravidade, forças e impulsos. A deteção de colisões determina se duas formas se intersetam (AABB, círculos, polígonos) e a resolução calcula como separar os corpos. Em muitos jogos usam-se corpos cinemáticos controlados por código em vez de física completa, para dar resposta mais previsível.' },
      { name: 'O pipeline de renderização', explanation: 'A cada frame, a cena é transformada por matrizes, projetada para o espaço de ecrã e desenhada pixel a pixel. O depth buffer decide que fragmentos ficam à frente. Cada chamada de desenho (draw call) tem custo, por isso agrupam-se objetos que partilham material, numa técnica chamada batching.' },
      { name: 'Animação, sprites e interpolação', explanation: 'A animação 2D usa sequências de sprites; a 3D usa esqueletos e malhas deformadas. Entre poses chave interpola-se com lerp (linear) ou slerp (esférica). A animação procedural, feita por código, é útil para efeitos como oscilações e seguimento suave.' },
      { name: 'Áudio, feedback e game feel', explanation: 'O som e o feedback visual (partículas, tremor de câmara, animação de impacto) dão peso às ações do jogador. O conceito de game feel descreve a sensação tátil de controlar o jogo. Pequenos atrasos, curvas de aceleração e resposta imediata valem mais do que gráficos detalhados.' },
      { name: 'Comportamento de NPCs e lógica de jogo', explanation: 'Os NPCs seguem regras de comportamento: máquinas de estados (patrulhar, perseguir, atacar), árvores de comportamento e procura de caminhos com algoritmos como A*. Uma máquina de estados bem desenhada é suficiente para a maioria dos inimigos e evita lógica imprevisível.' },
      { name: 'Otimização e desempenho', explanation: 'O desempenho mede-se com perfis de CPU e GPU, procurando o verdadeiro gargalo. Técnicas comuns incluem reutilizar objetos (object pooling) para evitar recolha de lixo, reduzir draw calls, usar níveis de detalhe e cortar o que está fora da vista (frustum culling). A regra é medir antes de otimizar.' },
      { name: 'Publicação e distribuição', explanation: 'Um jogo publica-se em lojas como Steam, itch.io, Google Play ou App Store, cada uma com requisitos próprios. É preciso compilar por plataforma, testar em dispositivos reais e preparar página, imagens e descrição. A versão final deve ser reproduzível a partir de um processo de build automatizado.' }
    ],
    quiz: [
      { question: 'Porque se multiplica a velocidade pelo delta time?', options: ['Para o movimento ser independente da taxa de frames', 'Para o jogo correr mais depressa', 'Para reduzir o tamanho do executável', 'Para desligar a física'], answer: 0, explanation: 'O delta time torna o movimento consistente em qualquer taxa de frames.' },
      { question: 'O que é uma draw call?', options: ['Uma chamada para desenhar um objeto no ecrã', 'Um erro de compilação', 'Um tipo de colisão', 'Uma função de áudio'], answer: 0, explanation: 'Cada draw call envia geometria para a GPU; reduzi-las melhora o desempenho.' },
      { question: 'Que algoritmo é usado para encontrar caminhos num mapa?', options: ['A*', 'Bubble sort', 'Base64', 'SHA-256'], answer: 0, explanation: 'O A* é um algoritmo de procura de caminhos muito usado em jogos.' }
    ]
  },
  {
    id: 'gamedesign',
    title: 'Design de Jogos',
    keys: ['game design', 'design de jogos', 'mecanicas de jogo', 'mecânicas', 'level design', 'narrativa de jogos', 'balanceamento', 'playtest', 'experiencia de jogo', 'game feel'],
    summary: 'Desenhar a experiência de jogo: mecânicas, dinâmicas, level design, balanceamento, curva de dificuldade e testes com jogadores.',
    topics: [
      { name: 'Mecânicas, dinâmicas e estética', explanation: 'As mecânicas são as regras e ações disponíveis (saltar, disparar, construir). As dinâmicas são os comportamentos que emergem quando os jogadores as usam. A estética é a experiência emocional resultante. Desenhar é escolher mecânicas que produzam as dinâmicas e emoções pretendidas.' },
      { name: 'O núcleo do jogo (core loop)', explanation: 'O core loop é a ação central que o jogador repete: explorar, combater, recolher, melhorar. Um bom núcleo é simples de entender e satisfatório de repetir. Todo o resto do jogo deve alimentar e variar esse ciclo, sem o diluir.' },
      { name: 'Curva de dificuldade e progressão', explanation: 'A dificuldade deve subir à medida que as competências do jogador crescem, mantendo-o no fluxo. Ensinam-se mecânicas uma a uma e depois combinam-se. Picos de dificuldade injustos quebram a confiança; dificuldade estagnada aborrece.' },
      { name: 'Level design', explanation: 'O nível é onde o jogo ensina sem palavras. O design de níveis usa composição, luz e cor para guiar o olhar, bloqueia caminhos e oferece escolhas significativas. Um bom nível ensina uma mecânica, testa-a e depois combina-a com as anteriores.' },
      { name: 'Balanceamento e economia de jogo', explanation: 'O balanceamento ajusta valores (dano, custo, tempo) para que as opções sejam competitivas e justas. A economia interna (moedas, recursos, experiência) regula o ritmo de progressão. Desequilíbrios criam estratégias dominantes que tornam o jogo monótono.' },
      { name: 'Narrativa e integração com o jogo', explanation: 'A história pode ser contada por cutscenes, diálogo, ambiente ou pela própria jogabilidade. Quando a narrativa e as mecânicas se contradizem surge dissonância ludonarrativa. Integrar história e ação reforça a imersão.' },
      { name: 'Prototipagem rápida', explanation: 'Antes de produzir arte final, testa-se a ideia com um protótipo feio mas jogável. Um protótipo responde à pergunta mais importante: isto é divertido? Falhar cedo e barato é melhor do que descobrir o problema depois de meses de produção.' },
      { name: 'Playtesting', explanation: 'O playtest observa pessoas reais a jogar e registra onde hesitam, se frustram ou se entusiasmam. O objetivo é encontrar problemas, não validar o que se fez. Observar sem intervir revela o que o jogo comunica de facto.' },
      { name: 'Acessibilidade em jogos', explanation: 'Opções como remapeamento de controlos, legendas, ajuste de dificuldade, modos de cor e redução de movimento tornam os jogos jogáveis por mais pessoas. A acessibilidade alarga o público e melhora a experiência para todos.' },
      { name: 'Documentação e produção', explanation: 'O game design document descreve mecânicas, níveis, narrativa e metas, servindo de referência à equipa. Em projetos ágeis, prefere-se documentação viva e curta a manuais extensos. Uma visão clara evita que a equipa reme em direções diferentes.' }
    ],
    quiz: [
      { question: 'O que é o core loop de um jogo?', options: ['A ação central que o jogador repete', 'O menu principal', 'O motor gráfico', 'O sistema de guardar'], answer: 0, explanation: 'O core loop é o ciclo de ação fundamental que sustenta o jogo.' },
      { question: 'Qual é o objetivo de um playtest?', options: ['Descobrir problemas observando jogadores reais', 'Provar que o jogo é perfeito', 'Escolher a paleta de cores', 'Medir a velocidade do servidor'], answer: 0, explanation: 'O playtest serve para encontrar dificuldades e problemas reais.' }
    ]
  },
  {
    id: 'graficos',
    title: 'Gráficos por Computador',
    keys: ['graficos', 'gráficos', 'computacao grafica', 'computação gráfica', 'shaders', 'shader', 'opengl', 'vulkan', 'directx', 'webgl', 'renderizacao', 'renderização', 'ray tracing', 'gpu', 'rasterizacao'],
    summary: 'Compreender como as imagens são geradas: pipeline gráfico, matrizes de projeção, shaders, iluminação, texturas e as diferenças entre rasterização e traçado de raios.',
    topics: [
      { name: 'Rasterização e traçado de raios', explanation: 'A rasterização projeta triângulos no ecrã e preenche os pixels, sendo rápida e usada em tempo real. O traçado de raios segue o caminho da luz e produz reflexos e sombras realistas, mas a custo elevado. Os motores modernos combinam ambas as técnicas.' },
      { name: 'O pipeline gráfico', explanation: 'Os vértices passam por transformações (modelo, vista, projeção), são montados em primitivas e depois fragmentados em pixels. O shader de vértices posiciona a geometria e o shader de fragmentos decide a cor de cada pixel. Compreender este percurso explica a maioria dos efeitos visuais.' },
      { name: 'Matrizes de transformação', explanation: 'As matrizes de modelo, vista e projeção convertem coordenadas do espaço local até ao espaço de ecrã. A multiplicação encadeada de matrizes permite compor transformações. A ordem importa: translações, rotações e escalas não são comutativas.' },
      { name: 'Iluminação', explanation: 'Os modelos de iluminação calculam a cor a partir de componentes ambiente, difusa e especular. O modelo de Phong e o de Blinn-Phong são clássicos; a iluminação baseada em física aproxima melhor os materiais reais. Sombras exigem mapas de profundidade.' },
      { name: 'Texturas e amostragem', explanation: 'As texturas aplicam imagens às superfícies através de coordenadas UV. Filtragem, mipmaps e modos de repetição controlam a qualidade em diferentes distâncias. O aliasing reduz-se com anti-aliasing por supersampling ou multiamostragem.' },
      { name: 'Shaders programáveis', explanation: 'Os shaders são pequenos programas que correm na GPU, escritos em GLSL, HLSL ou WGSL. Permitem efeitos personalizados: água, fogo, distorção, pós-processamento. São o principal instrumento criativo dos gráficos modernos.' },
      { name: 'Z-buffer e visibilidade', explanation: 'O depth buffer guarda a profundidade do fragmento mais próximo para decidir o que é visível. O problema de z-fighting surge quando duas superfícies têm profundidades quase iguais. Culling de faces traseiras e frustum culling poupam trabalho.' },
      { name: 'Modelos 3D e malhas', explanation: 'Uma malha é composta por vértices, arestas e faces. Normais, tangentes e coordenadas UV acompanham cada vértice. Malhas podem ser otimizadas com níveis de detalhe e indexação para reutilizar vértices.' },
      { name: 'Pós-processamento', explanation: 'Depois de renderizar a cena, aplicam-se efeitos à imagem final: bloom, desfoque de movimento, vinhetas, correção de cor. Estes efeitos dão acabamento cinematográfico mas têm custo, pelo que se aplicam com parcimónia.' },
      { name: 'Otimização gráfica', explanation: 'O desempenho gráfico mede-se em tempo por frame e largura de banda. Reduzir overdraw, reutilizar materiais, agrupar draw calls e usar compressão de texturas são medidas essenciais. A resolução e o número de luzes dinâmicas são os maiores fatores de custo.' }
    ],
    quiz: [
      { question: 'Qual é a diferença entre rasterização e traçado de raios?', options: ['A rasterização projeta triângulos; o traçado segue a luz', 'São a mesma técnica', 'O traçado de raios é mais rápido', 'A rasterização só funciona em 3D'], answer: 0, explanation: 'A rasterização é rápida e usada em tempo real; o traçado de raios simula a luz com mais realismo.' },
      { question: 'Para que serve o depth buffer?', options: ['Decidir que fragmentos estão à frente', 'Guardar as texturas', 'Compilar shaders', 'Criar animações'], answer: 0, explanation: 'O depth buffer resolve a visibilidade comparando profundidades.' }
    ]
  }
]
