export default [
  {
    id: 'dados',
    title: 'Ciência de Dados e Análise',
    keys: ['ciencia de dados', 'ciência de dados', 'data science', 'analise de dados', 'análise de dados', 'data analysis', 'estatistica', 'estatística', 'regressao', 'regressão', 'classificacao', 'classificação', 'pandas', 'numpy', 'jupyter', 'visualizacao de dados', 'visualização de dados', 'big data'],
    summary: 'Recolher, tratar, analisar e comunicar dados: estatística descritiva e inferencial, limpeza, visualização, modelos de regressão e classificação e avaliação de resultados.',
    topics: [
      { name: 'O ciclo de vida dos dados', explanation: 'Um projeto de dados começa pela pergunta e pela recolha, passa pela limpeza e transformação, segue para a análise e termina na comunicação dos resultados. A limpeza costuma consumir a maior parte do tempo, porque dados reais têm valores em falta, duplicados e erros de formato.' },
      { name: 'Estatística descritiva', explanation: 'As medidas de tendência central (média, mediana, moda) resumem o centro dos dados; as de dispersão (desvio padrão, variância, amplitude interquartil) descrevem o espalhamento. A mediana é mais robusta a valores extremos do que a média, o que importa em distribuições assimétricas.' },
      { name: 'Distribuições e probabilidade', explanation: 'A distribuição normal é a mais usada, mas muitas variáveis reais seguem distribuições assimétricas. Compreender probabilidade condicional e o teorema de Bayes é essencial para interpretar resultados. A lei dos grandes números explica porque as estimativas estabilizam com mais amostras.' },
      { name: 'Limpeza e preparação dos dados', explanation: 'Tratar valores em falta (remover, imputar ou marcar), corrigir tipos, remover duplicados e detetar valores atípicos são passos obrigatórios. As decisões de limpeza afetam diretamente os resultados, pelo que devem ser documentadas e reproduzíveis.' },
      { name: 'Visualização de dados', explanation: 'Gráficos revelam padrões que as tabelas escondem. O tipo de gráfico deve corresponder à pergunta: barras para comparações, linhas para tendências, dispersão para relações. Um bom gráfico tem título, eixos legendados e escala honesta, sem enganar quem lê.' },
      { name: 'Correlação e causalidade', explanation: 'A correlação mede associação linear entre duas variáveis, mas não prova causalidade. Confundidores podem criar correlações espúrias. Distinguir os dois é uma das competências mais importantes de quem analisa dados.' },
      { name: 'Regressão', explanation: 'A regressão linear modela a relação entre uma variável dependente e uma ou mais independentes. Os coeficientes indicam o efeito de cada variável. A regressão logística adapta-se a resultados binários, como sucesso ou falha.' },
      { name: 'Classificação e agrupamento', explanation: 'Os modelos de classificação preveem categorias, como spam ou não spam. O agrupamento (clustering) encontra grupos sem rótulos, como na segmentação de clientes. A escolha do modelo depende do tipo de pergunta e dos dados disponíveis.' },
      { name: 'Avaliação de modelos', explanation: 'A exatidão isolada é enganadora em conjuntos desequilibrados. A matriz de confusão, a precisão, a sensibilidade e a pontuação F1 dão uma visão mais completa. A validação cruzada estima o desempenho em dados não vistos.' },
      { name: 'Comunicação e ética dos dados', explanation: 'Uma análise só tem valor se for compreendida. Narrar os resultados com clareza, apresentar limitações e respeitar a privacidade são responsabilidades de quem trabalha com dados. O viés nos dados produz decisões injustas se não for reconhecido.' }
    ],
    quiz: [
      { question: 'Qual medida é mais robusta a valores extremos?', options: ['A mediana', 'A média', 'A soma', 'O máximo'], answer: 0, explanation: 'A mediana não é afetada por valores extremos, ao contrário da média.' },
      { question: 'Correlação implica causalidade?', options: ['Não', 'Sim, sempre', 'Só em dados grandes', 'Só em séries temporais'], answer: 0, explanation: 'Correlação não prova causalidade; pode haver confundidores.' }
    ]
  },
  {
    id: 'hardware',
    title: 'Hardware e Sistemas Embarcados',
    keys: ['hardware', 'embarcados', 'sistemas embarcados', 'arduino', 'raspberry', 'microcontrolador', 'eletronica', 'eletrónica', 'circuitos', 'processador', 'cpu', 'memoria ram', 'arquitetura de computadores', 'iot', 'internet das coisas', 'sensores', 'atuadores'],
    summary: 'Compreender como o hardware executa software: arquitetura de computadores, memória e barramentos, eletrónica básica, microcontroladores, sensores e sistemas embarcados.',
    topics: [
      { name: 'Arquitetura de computadores', explanation: 'O modelo de von Neumann tem uma unidade de processamento, memória e canais de comunicação. As instruções e os dados partilham a mesma memória, o que cria o gargalo de von Neumann. Arquiteturas mais recentes separam dados e instruções para mitigar esta limitação.' },
      { name: 'O processador e o ciclo de instrução', explanation: 'A CPU repete buscar, descodificar e executar instruções. O pipeline sobrepõe estas fases para aumentar o débito, mas introduz dependências e previsão de saltos. Os registos são a memória mais rápida, seguida das caches L1, L2 e L3.' },
      { name: 'Hierarquia de memória', explanation: 'A memória organiza-se em níveis: registos, caches, RAM e armazenamento. Cada nível abaixo é maior e mais lento. A localidade espacial e temporal dos acessos explica porque as caches funcionam tão bem e porque o código com bom acesso sequencial é mais rápido.' },
      { name: 'Eletrónica digital básica', explanation: 'As portas lógicas (AND, OR, NOT, NAND) combinam sinais binários e constroem circuitos como somadores e flip-flops. Os flip-flops guardam um bit e são a base dos registos e da memória. Compreender a lógica digital explica o funcionamento da computação.' },
      { name: 'Microcontroladores', explanation: 'Um microcontrolador integra processador, memória e periféricos num só chip. O Arduino é simples e acessível; o ESP32 acrescenta Wi-Fi e Bluetooth. Programam-se em C/C++ e respondem a eventos com interrupções e temporizadores.' },
      { name: 'Sensores e atuadores', explanation: 'Os sensores medem o mundo físico (temperatura, luz, distância, movimento) e convertem-no em sinais elétricos. Os atuadores fazem o contrário: motores, relés e ecrãs. O conversor analógico-digital traduz sinais contínuos em valores discretos.' },
      { name: 'Protocolos de comunicação embarcada', explanation: 'O I2C usa dois fios e permite vários dispositivos; o SPI é mais rápido e usa quatro; o UART é simples e ponto a ponto. Cada protocolo tem compromissos de velocidade, número de fios e distância, e escolher bem evita problemas de integração.' },
      { name: 'Sistemas em tempo real', explanation: 'Um sistema em tempo real tem prazos que, se falhados, comprometem o funcionamento. Nos sistemas críticos, o pior caso importa mais do que a média. O escalonamento por prioridades garante que tarefas urgentes respondem a tempo.' },
      { name: 'Eficiência energética', explanation: 'Muitos dispositivos embarcados funcionam a bateria, pelo que poupar energia é essencial. Técnicas como modos de sono, redução da frequência e desligar periféricos inativos prolongam a autonomia. O consumo é um requisito de design, não um detalhe.' },
      { name: 'IoT e ligação à nuvem', explanation: 'A Internet das Coisas liga dispositivos físicos à nuvem para monitorização e controlo. Envia telemetria por protocolos leves como MQTT, que usa menos largura de banda do que HTTP. A segurança é crítica, porque dispositivos comprometidos podem afetar toda a rede.' }
    ],
    quiz: [
      { question: 'O que caracteriza o modelo de von Neumann?', options: ['Instruções e dados partilham a mesma memória', 'Existem dois processadores', 'Não usa memória', 'Só funciona sem caches'], answer: 0, explanation: 'No modelo de von Neumann, instruções e dados partilham a mesma memória, criando o respetivo gargalo.' },
      { question: 'Qual protocolo embarcado usa apenas dois fios?', options: ['I2C', 'SPI', 'UART', 'USB'], answer: 0, explanation: 'O I2C usa dois fios e permite vários dispositivos no mesmo barramento.' }
    ]
  },
  {
    id: 'agile',
    title: 'Metodologias Ágeis e Gestão de Projetos',
    keys: ['agile', 'agil', 'ágil', 'scrum', 'kanban', 'metodologias ageis', 'metodologias ágeis', 'gestao de projetos', 'gestão de projetos', 'sprint', 'backlog', 'user stories', 'histórias de utilizador', 'historias de utilizador', 'product owner', 'scrum master', 'retrospectiva', 'pmi', 'waterfall', 'cascata'],
    summary: 'Planear e entregar software de forma iterativa: princípios ágeis, Scrum e Kanban, histórias de utilizador, estimativas, priorização e melhoria contínua.',
    topics: [
      { name: 'O manifesto ágil', explanation: 'O manifesto ágil valoriza indivíduos e interações, software a funcionar, colaboração com o cliente e resposta à mudança, acima de processos rígidos e documentação extensa. Não rejeita os itens da direita, dá-lhes menos peso quando entram em conflito.' },
      { name: 'Iteração e incremento', explanation: 'Os métodos ágeis entregam software em incrementos curtos, cada um funcional e testado. Isto permite obter feedback cedo e ajustar o rumo antes de investir demasiado. A entrega frequente reduz o risco de construir a coisa errada.' },
      { name: 'Scrum: papéis e eventos', explanation: 'No Scrum, o Product Owner define o valor, o Scrum Master facilita o processo e a equipa de desenvolvimento constrói. As sprints, as reuniões diárias, a revisão e a retrospectiva estruturam o ciclo de trabalho.' },
      { name: 'Backlog e histórias de utilizador', explanation: 'O backlog do produto é a lista priorizada de trabalho. As histórias de utilizador descrevem necessidades na perspetiva do utilizador e incluem critérios de aceitação. Escrever histórias pequenas e claras facilita a estimativa e a entrega.' },
      { name: 'Estimativas e planeamento', explanation: 'A estimativa relativa, muitas vezes com pontos de história e a sequência de Fibonacci, evita falsas precisões. A velocidade da equipa ajuda a prever quanto trabalho cabe numa sprint. Planear é ajustar continuamente, não prever o futuro com exatidão.' },
      { name: 'Kanban e fluxo', explanation: 'O Kanban visualiza o trabalho em colunas e limita o trabalho em curso (WIP) para reduzir mudanças de contexto. Mede o tempo de ciclo e o débito, procurando um fluxo contínuo. É útil quando o trabalho chega de forma irregular.' },
      { name: 'Reuniões e comunicação', explanation: 'A reunião diária de 15 minutos sincroniza a equipa em torno de três perguntas: o que fiz, o que vou fazer e o que me bloqueia. Comunicação frequente e honesta deteta bloqueios cedo e mantém todos alinhados.' },
      { name: 'Métricas de processo', explanation: 'A velocidade mede o trabalho concluído por sprint; o gráfico de burndown mostra o progresso; o tempo de ciclo mede quanto demora uma tarefa. As métricas servem para melhorar o processo, não para avaliar pessoas.' },
      { name: 'Melhoria contínua', explanation: 'A retrospectiva no fim de cada sprint identifica o que correu bem e o que pode melhorar. Escolher uma ou duas ações concretas e verificá-las na sprint seguinte transforma a equipa ao longo do tempo. Melhorar o processo é tão importante como entregar.' },
      { name: 'Ágil em contexto real', explanation: 'O ágil adapta-se, não se aplica de forma rígida. Em contextos regulados ou com prazos fixos, combinam-se práticas. O objetivo é entregar valor com previsibilidade e aprender depressa, não cumprir rituais por cumprir.' }
    ],
    quiz: [
      { question: 'O que é a reunião diária no Scrum?', options: ['Uma sincronização curta de 15 minutos', 'Uma revisão de código', 'Uma reunião de várias horas', 'Um relatório escrito'], answer: 0, explanation: 'A reunião diária sincroniza a equipa em poucos minutos.' },
      { question: 'Para que serve o limite de trabalho em curso (WIP) no Kanban?', options: ['Reduzir mudanças de contexto e melhorar o fluxo', 'Aumentar o número de tarefas', 'Eliminar a necessidade de testes', 'Definir os salários'], answer: 0, explanation: 'Limitar o WIP reduz a sobrecarga e melhora o fluxo de entrega.' }
    ]
  },
  {
    id: 'blockchain',
    title: 'Blockchain e Tecnologias Descentralizadas',
    keys: ['blockchain', 'cadeia de blocos', 'criptomoeda', 'criptomoedas', 'bitcoin', 'ethereum', 'smart contracts', 'contratos inteligentes', 'web3', 'nft', 'defi', 'descentralizacao', 'descentralização', 'hash', 'consenso', 'mineração', 'mineracao'],
    summary: 'Compreender registos distribuídos: funções de hash, blocos encadeados, consenso, contratos inteligentes, carteiras e as limitações destas tecnologias.',
    topics: [
      { name: 'Funções de hash criptográficas', explanation: 'Uma função de hash transforma qualquer entrada num resumo de tamanho fixo. As propriedades essenciais são ser determinística, rápida, irreversível e resistente a colisões. Qualquer alteração na entrada muda completamente o resultado, o que garante a integridade dos dados.' },
      { name: 'Blocos e encadeamento', explanation: 'Um bloco agrupa transações e contém o hash do bloco anterior, formando uma cadeia. Alterar um bloco antigo mudaria todos os hashes seguintes, tornando a fraude detetável. Esta é a base da imutabilidade da cadeia.' },
      { name: 'Descentralização e nós', explanation: 'Em vez de um servidor central, muitos nós mantêm cópias do registo. A descentralização elimina pontos únicos de falha e de controlo, mas torna a coordenação mais difícil. Cada nó valida as transações segundo as regras do protocolo.' },
      { name: 'Mecanismos de consenso', explanation: 'A prova de trabalho exige gastar poder computacional para propor blocos; a prova de participação escolhe validadores com base na sua participação. O consenso garante que todos os nós concordam sobre a ordem das transações sem uma autoridade central.' },
      { name: 'Transações e carteiras', explanation: 'Uma carteira guarda chaves privadas que assinam transações. A chave pública deriva da privada e o endereço da pública. Quem tem a chave privada controla os fundos, pelo que a sua perda é irreversível e a sua exposição é fatal.' },
      { name: 'Contratos inteligentes', explanation: 'Um contrato inteligente é código que corre na cadeia e executa automaticamente quando certas condições se verificam. São imutáveis depois de publicados, o que dá garantias mas torna os erros caros. Uma vulnerabilidade pode ser explorada por qualquer pessoa.' },
      { name: 'Limitações e custos', explanation: 'As cadeias públicas são lentas e caras por transação quando comparadas com bases de dados tradicionais. O consumo energético de alguns mecanismos é elevado. A escalabilidade resolve-se com camadas secundárias e otimizações.' },
      { name: 'Casos de uso legítimos', explanation: 'Além das moedas, a tecnologia serve para registos de proveniência, cadeias de abastecimento e identidade verificável. Aplicações de finanças descentralizadas recriam serviços financeiros em protocolos. Cada caso deve justificar porque precisa de descentralização.' },
      { name: 'Segurança e ataques comuns', explanation: 'Os ataques de reentrância, os erros de controlo de acesso e os oráculos manipulados são riscos frequentes em contratos. As auditorias de código e os testes rigorosos são essenciais. Uma vez publicado, o código não se corrige facilmente.' },
      { name: 'Avaliação crítica', explanation: 'Nem tudo precisa de blockchain. Quando há confiança entre as partes e um dono claro dos dados, uma base de dados tradicional é mais simples e eficiente. A tecnologia acrescenta valor sobretudo quando se precisa de um registo sem autoridade central.' }
    ],
    quiz: [
      { question: 'O que garante a integridade numa cadeia de blocos?', options: ['O encadeamento de hashes de cada bloco com o anterior', 'Um servidor central', 'Uma palavra-passe', 'A velocidade da rede'], answer: 0, explanation: 'Cada bloco contém o hash do anterior, o que torna qualquer alteração detetável.' },
      { question: 'O que controla os fundos numa carteira?', options: ['A chave privada', 'O nome de utilizador', 'O endereço público', 'O número de transações'], answer: 0, explanation: 'Quem tem a chave privada controla os fundos; a pública e o endereço derivam dela.' }
    ]
  },
  {
    id: 'testes',
    title: 'Testes de Software e Qualidade',
    keys: ['testes', 'testes de software', 'qa', 'qualidade de software', 'testes unitarios', 'testes unitários', 'unit tests', 'integracao', 'integração', 'testes de integração', 'tdd', 'test driven development', 'regressao', 'regressão', 'automacao de testes', 'automação de testes', 'selenium', 'cypress', 'jest', 'pytest'],
    summary: 'Garantir a qualidade do software: tipos de teste, testes unitários e de integração, TDD, testes automatizados, cobertura, e testes de desempenho e segurança.',
    topics: [
      { name: 'Porque testar software', explanation: 'Testar reduz o risco de defeitos chegarem aos utilizadores e dá confiança para alterar o código. O custo de corrigir um defeito cresce à medida que avança no ciclo de desenvolvimento. Os testes são também documentação viva do comportamento esperado.' },
      { name: 'A pirâmide de testes', explanation: 'Na base estão muitos testes unitários, rápidos e baratos; no meio, testes de integração; no topo, poucos testes de ponta a ponta, lentos e frágeis. Uma pirâmide equilibrada dá confiança com rapidez.' },
      { name: 'Testes unitários', explanation: 'Um teste unitário verifica uma pequena unidade isolada, como uma função. Deve ser rápido, determinístico e independente de recursos externos. Isolar dependências com simulações (mocks) mantém os testes focados na unidade.' },
      { name: 'Testes de integração', explanation: 'Os testes de integração verificam a colaboração entre componentes, como o acesso a uma base de dados. Detetam problemas que os testes unitários não veem, como erros de configuração ou de interface. São mais lentos, por isso usam-se em menor número.' },
      { name: 'Testes de ponta a ponta', explanation: 'Os testes de ponta a ponta simulam o percurso real do utilizador através da aplicação. Dão a maior confiança sobre o funcionamento global, mas são lentos e sensíveis a mudanças de interface. Devem cobrir os fluxos críticos.' },
      { name: 'Desenvolvimento orientado a testes (TDD)', explanation: 'No TDD escreve-se primeiro um teste que falha, depois o código mínimo para o passar e por fim refatora-se. Este ciclo curto força um design mais testável e um foco claro no comportamento. Reduz defeitos e o medo de alterar o código.' },
      { name: 'Cobertura de testes', explanation: 'A cobertura mede a percentagem de código executada pelos testes, mas não a qualidade das verificações. Uma cobertura alta com testes fracos dá falsa segurança. A cobertura é uma orientação, não uma meta a atingir a qualquer custo.' },
      { name: 'Automação de testes', explanation: 'Ferramentas como Jest, pytest, JUnit e Cypress automatizam a execução dos testes. A integração contínua corre-os a cada alteração, detetando regressões cedo. Testar automaticamente é o que torna os testes úteis no dia a dia.' },
      { name: 'Testes de desempenho e carga', explanation: 'Os testes de carga verificam como o sistema se comporta sob utilização intensa, medindo tempo de resposta e débito. Identificam gargalos antes de irem para produção. Simulam muitos utilizadores simultâneos para avaliar a escalabilidade.' },
      { name: 'Testes de segurança', explanation: 'Testar segurança procura vulnerabilidades como injeção, falhas de autenticação e exposição de dados. As ferramentas de análise estática e dinâmica ajudam, mas nada substitui a revisão de código. A segurança deve ser testada desde o início, não no fim.' }
    ],
    quiz: [
      { question: 'O que caracteriza um bom teste unitário?', options: ['Ser rápido, determinístico e isolado', 'Depender da base de dados real', 'Demorar vários minutos', 'Só correr em produção'], answer: 0, explanation: 'Um teste unitário deve ser rápido, determinístico e independente de recursos externos.' },
      { question: 'Na pirâmide de testes, qual a base?', options: ['Muitos testes unitários', 'Poucos testes de ponta a ponta', 'Apenas testes de carga', 'Nenhum teste'], answer: 0, explanation: 'A base da pirâmide são os testes unitários, rápidos e numerosos.' }
    ]
  },
  {
    id: 'arquitetura',
    title: 'Arquitetura de Software',
    keys: ['arquitetura de software', 'arquitetura', 'padroes de desenho', 'padrões de desenho', 'design patterns', 'solid', 'clean code', 'codigo limpo', 'microservicos', 'microserviços', 'monolito', 'monolith', 'acoplamento', 'coesao', 'coesão', 'refatoracao', 'refatoração', 'mvc', 'api rest', 'ddd', 'domain driven design'],
    summary: 'Estruturar software para durar: princípios SOLID, padrões de desenho, separação de responsabilidades, arquiteturas em camadas e microserviços, e refatoração.',
    topics: [
      { name: 'Porque a arquitetura importa', explanation: 'A arquitetura define como o sistema se organiza em componentes e como estes comunicam. Uma boa estrutura facilita a mudança; uma má torna cada alteração um risco. As decisões de arquitetura são difíceis de reverter, por isso exigem cuidado.' },
      { name: 'Separação de responsabilidades', explanation: 'Cada componente deve ter uma responsabilidade clara e bem delimitada. Separar apresentação, lógica de negócio e acesso a dados permite alterar uma parte sem afetar as outras. A separação reduz o acoplamento e aumenta a testabilidade.' },
      { name: 'Coesão e acoplamento', explanation: 'Alta coesão significa que o que está junto pertence realmente junto; baixo acoplamento significa que os módulos dependem pouco uns dos outros. O objetivo é código fácil de entender, testar e alterar. Estes dois conceitos guiam quase todas as boas decisões de design.' },
      { name: 'Princípios SOLID', explanation: 'SOLID reúne cinco princípios: responsabilidade única, aberto-fechado, substituição de Liskov, segregação de interfaces e inversão de dependências. Aplicados em conjunto, produzem código mais flexível e testável. São orientações, não regras cegas.' },
      { name: 'Padrões de desenho', explanation: 'Os padrões de desenho são soluções conhecidas para problemas recorrentes. O observador notifica subscritores; a fábrica cria objetos; o estratégia troca algoritmos. Conhecer padrões dá um vocabulário comum, mas usar padrões desnecessários complica o código.' },
      { name: 'Arquitetura em camadas', explanation: 'A arquitetura em camadas organiza o sistema em níveis com dependências ordenadas, como apresentação, serviço e repositório. As camadas de cima dependem das de baixo, nunca o contrário. Isto isola a lógica de negócio dos detalhes técnicos.' },
      { name: 'Monólito versus microserviços', explanation: 'Um monólito é uma aplicação única; os microserviços dividem o sistema em serviços autónomos. Os microserviços escalam e evoluem de forma independente, mas trazem complexidade de rede, consistência e operação. Começar por um monólito bem estruturado é frequentemente a melhor escolha.' },
      { name: 'APIs e contratos', explanation: 'Uma API é um contrato entre sistemas. Uma API bem desenhada é consistente, versionada e previsível. O REST organiza recursos em torno de URLs e métodos HTTP. Os contratos claros permitem evoluir as partes de forma independente.' },
      { name: 'Refatoração', explanation: 'Refatorar é melhorar a estrutura interna do código sem alterar o comportamento. Faz-se em passos pequenos, com testes a proteger contra regressões. Refatorar regularmente evita que a dívida técnica se acumule até paralisar o desenvolvimento.' },
      { name: 'Dívida técnica', explanation: 'A dívida técnica são atalhos que aceleram agora mas tornam a mudança mais lenta no futuro. Alguma dívida é aceitável e deliberada; outra acumula-se sem controlo. Reconhecê-la e pagá-la a tempo é parte da responsabilidade de qualquer equipa.' }
    ],
    quiz: [
      { question: 'O que significa baixo acoplamento?', options: ['Os módulos dependem pouco uns dos outros', 'O código é lento', 'Não há testes', 'Tudo está numa função'], answer: 0, explanation: 'Baixo acoplamento significa dependências reduzidas entre módulos, facilitando a mudança.' },
      { question: 'O que se mantém igual durante uma refatoração?', options: ['O comportamento observável', 'O nome das variáveis', 'A estrutura interna', 'A linguagem'], answer: 0, explanation: 'Refatorar melhora a estrutura sem alterar o comportamento observável.' }
    ]
  }
]
