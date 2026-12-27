export default [
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'Qual é a principal diferença entre um contentor e uma máquina virtual?',
    opts: [
      'O contentor partilha o kernel do sistema anfitrião; a máquina virtual tem o seu próprio sistema operativo',
      'O contentor é sempre mais pesado',
      'A máquina virtual não isola processos',
      'São exatamente a mesma tecnologia'
    ],
    ans: 0,
    hint: 'Pensa no que cada um inclui para além da aplicação.',
    why: 'Uma máquina virtual inclui um sistema operativo completo, sendo pesada e lenta a arrancar. Um contentor empacota a aplicação e as suas dependências partilhando o kernel, sendo leve e rápido.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [3],
    q: 'Na integração contínua, cada alteração de código é automaticamente compilada e testada.',
    ansBool: true,
    why: 'Verdadeiro. A integração contínua deteta problemas logo que surgem, quando são baratos de corrigir. Um pipeline corre análise estática, testes e construção de artefactos a cada alteração.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'O que faz o Kubernetes quando o estado real de um cluster diverge do estado desejado?',
    opts: [
      'Age para reconvergir o sistema ao estado desejado, recriando réplicas em falta',
      'Envia um email ao administrador e para',
      'Apaga todo o cluster',
      'Desliga a rede'
    ],
    ans: 0,
    hint: 'O Kubernetes é declarativo: descreves o que queres e ele converge.',
    why: 'O Kubernetes usa o padrão de reconciliação: compara continuamente o estado desejado com o real e age para os aproximar. Se um pod falha, é recriado automaticamente.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [5],
    q: 'Quais destas ferramentas são de infraestrutura como código?',
    opts: [
      'Terraform',
      'Ansible',
      'Docker Compose para descrever serviços',
      'Photoshop'
    ],
    ansMulti: [0, 1, 2],
    why: 'Terraform e Ansible descrevem e provisionam infraestrutura em ficheiros versionados, e o Docker Compose descreve serviços. O Photoshop é edição de imagem, sem relação com infraestrutura.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'O que é uma implantação canary?',
    opts: [
      'Lançar a nova versão para uma pequena percentagem de utilizadores antes de a generalizar',
      'Lançar tudo de uma vez para todos os utilizadores',
      'Reverter automaticamente todas as alterações',
      'Testar o software apenas em laboratório'
    ],
    ans: 0,
    why: 'Na implantação canary, a nova versão é exposta a um grupo reduzido de utilizadores. Se não houver problemas, o tráfego é aumentado gradualmente, limitando o impacto de uma falha.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [1],
    q: 'As imagens Docker são construídas em ______ reutilizáveis, o que acelera builds e reduz o tamanho.',
    accept: ['camadas', 'camada', 'layers', 'layer'],
    why: 'Cada instrução de um Dockerfile cria uma camada. As camadas são reutilizadas em cache, tornando os builds mais rápidos e as imagens mais eficientes em armazenamento.'
  },
  {
    t: 'code',
    d: 2,
    topics: [3],
    q: 'O que faz esta instrução de um Dockerfile?',
    code: 'FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev',
    opts: [
      'Define a imagem base, o diretório de trabalho, copia as dependências e instala-as apenas de produção',
      'Cria uma máquina virtual com Node.js',
      'Compila código C++',
      'Inicia um servidor web na porta 20'
    ],
    ans: 0,
    hint: 'Copiar primeiro o manifesto de dependências aproveita a cache de camadas.',
    why: 'A imagem base é o Node 20 Alpine, define-se /app como diretório, copiam-se os manifestos e instalam-se as dependências de produção. Copiar os manifestos primeiro aproveita a cache quando só o código muda.'
  },
  {
    t: 'single',
    d: 3,
    topics: [7],
    q: 'Qual é a diferença entre escalonamento horizontal e vertical?',
    opts: [
      'O horizontal acrescenta instâncias; o vertical aumenta os recursos de uma só',
      'O horizontal reduz o número de servidores',
      'O vertical distribui o tráfego entre servidores',
      'São sinónimos'
    ],
    ans: 0,
    why: 'O escalonamento horizontal adiciona máquinas ou réplicas, melhorando a tolerância a falhas. O vertical aumenta CPU, memória ou disco de uma instância, tendo limites físicos e um ponto único de falha.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [7],
    q: 'Quais destas medidas aumentam a resiliência de um sistema distribuído?',
    opts: [
      'Balanceamento de carga entre réplicas',
      'Isolamento de falhas para evitar efeito em cascata',
      'Réplicas em zonas de disponibilidade diferentes',
      'Colocar todos os serviços numa única máquina'
    ],
    ansMulti: [0, 1, 2],
    why: 'Balanceamento, isolamento de falhas e distribuição por zonas aumentam a resiliência. Concentrar tudo numa máquina cria um ponto único de falha e agrava o risco.'
  },
  {
    t: 'single',
    d: 3,
    topics: [6],
    q: 'O que reúne a observabilidade de um sistema?',
    opts: [
      'Métricas, registos e rastreamento distribuído',
      'Apenas o código-fonte',
      'As imagens Docker',
      'As mensagens de commit'
    ],
    ans: 0,
    why: 'A observabilidade combina métricas, logs e tracing distribuído para perceber o estado interno de um sistema complexo antes de os utilizadores se queixarem. Alertas bem calibrados evitam ruído.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [8],
    q: 'Gerir segredos com cofres dedicados e aplicar o princípio do menor privilégio são práticas de segurança na cadeia de entrega.',
    ansBool: true,
    why: 'Verdadeiro. Guardar segredos em cofres, limitar privilégios de contas e pipelines, e analisar dependências protegem a cadeia de entrega. A segurança tem de ser parte do pipeline, não um passo final.'
  },
  {
    t: 'order',
    d: 3,
    topics: [3],
    q: 'Ordena as etapas típicas de um pipeline de integração contínua.',
    items: [
      'Obter o código e instalar dependências',
      'Executar análise estática e linting',
      'Correr os testes automatizados',
      'Construir e publicar o artefacto'
    ],
    why: 'O pipeline prepara o ambiente, verifica a qualidade com análise estática, corre os testes e só então constrói o artefacto. Falhas precoces poupam tempo e evitam publicar código defeituoso.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'O que distingue IaaS, PaaS e SaaS?',
    opts: [
      'IaaS fornece máquinas e redes; PaaS fornece plataformas de execução; SaaS fornece aplicações prontas',
      'São três nomes para o mesmo serviço',
      'IaaS é para utilizadores finais e SaaS para programadores',
      'PaaS só existe em nuvens privadas'
    ],
    ans: 0,
    why: 'IaaS dá controlo sobre máquinas e redes, PaaS abstrai a infraestrutura e entrega uma plataforma para correr código, e SaaS entrega aplicações prontas a usar. O controlo diminui à medida que se sobe de nível.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [4],
    q: 'Quais destas estratégias reduzem o risco numa implantação?',
    opts: [
      'Blue-green, alternando entre dois ambientes idênticos',
      'Canary, expondo a versão nova a poucos utilizadores',
      'Capacidade de reverter rapidamente',
      'Publicar sem qualquer forma de reversão'
    ],
    ansMulti: [0, 1, 2],
    why: 'Blue-green, canary e a capacidade de reverter reduzem o risco de uma publicação. Publicar sem reversão torna qualquer falha irreversível e potencialmente catastrófica.'
  },
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'Qual é o objetivo central da cultura DevOps?',
    opts: [
      'Entregar software com mais frequência e menos risco, através de automação e colaboração',
      'Separar totalmente o desenvolvimento das operações',
      'Eliminar os testes para acelerar',
      'Trabalhar sem controlo de versões'
    ],
    ans: 0,
    why: 'O DevOps aproxima desenvolvimento e operações, promovendo automação, colaboração e feedback rápido, para tornar a entrega de software uma rotina previsível em vez de um evento arriscado.'
  }
]
