export default [
  {
    id: 'git',
    title: 'Git e Controlo de Versões',
    keys: ['git', 'github', 'gitlab', 'controlo de versoes', 'controlo de versões', 'versionamento', 'branch', 'merge', 'pull request'],
    summary: 'Dominar o controlo de versões: repositórios, commits, ramos, fusões, resolução de conflitos, rebase e fluxos de trabalho em equipa.',
    topics: [
      { name: 'O que é o controlo de versões', explanation: 'O controlo de versões registra a evolução de um projeto, permitindo voltar a qualquer ponto anterior. O Git é distribuído: cada pessoa tem o histórico completo no seu computador. Isto torna o trabalho em equipa e a recuperação de erros muito mais seguros.' },
      { name: 'Repositórios, commits e o grafo', explanation: 'Um repositório é um grafo de commits, onde cada commit é um instantâneo do projeto com um identificador único. Cada commit aponta para o anterior, formando o histórico. Compreender o grafo explica merges, rebase e o estado destacado.' },
      { name: 'A área de preparação (staging)', explanation: 'O Git tem três zonas: o diretório de trabalho, a área de preparação (index) e o repositório. O add move alterações para a preparação e o commit grava-as no histórico. Esta separação permite escolher exatamente o que entra em cada commit.' },
      { name: 'Ramos e fusões', explanation: 'Um ramo é uma referência móvel a um commit, permitindo trabalhar em paralelo sem afetar o principal. O merge combina dois ramos, criando um commit de fusão quando divergem. Manter ramos curtos reduz conflitos.' },
      { name: 'Conflitos e a sua resolução', explanation: 'Um conflito surge quando duas alterações tocam nas mesmas linhas. O Git marca as zonas em conflito e cabe ao programador escolher o resultado. Resolver conflitos cedo, com commits pequenos, é muito mais fácil do que acumular divergências.' },
      { name: 'Rebase e histórico linear', explanation: 'O rebase reaplica commits sobre outra base, produzindo um histórico linear e limpo. Ao contrário do merge, reescreve o histórico, pelo que nunca deve ser usado em ramos partilhados. A regra de ouro é não reescrever história que outros já têm.' },
      { name: 'Remotos, clone, fetch e pull', explanation: 'Um repositório remoto é uma cópia partilhada, como no GitHub. O clone copia o repositório completo, o fetch traz as novidades sem as aplicar e o pull faz fetch seguido de merge. O push envia os commits locais para o remoto.' },
      { name: 'Desfazer alterações', explanation: 'O restore desfaz alterações no diretório de trabalho, o reset move a referência do ramo e o revert cria um commit que anula outro. O revert é o método seguro para ramos partilhados. O reflog recupera commits aparentemente perdidos.' },
      { name: 'Fluxos de trabalho em equipa', explanation: 'Fluxos como Git Flow, GitHub Flow ou trunk-based definem como se usam os ramos. As pull requests permitem revisão de código antes de integrar. Regras de proteção de ramos e revisão obrigatória melhoram a qualidade.' },
      { name: 'Boas práticas', explanation: 'Commits pequenos e atómicos, mensagens claras no imperativo e ficheiros .gitignore bem definidos são essenciais. Nunca se devem versionar segredos, dependências pesadas ou ficheiros gerados. Um histórico legível é documentação do projeto.' }
    ],
    quiz: [
      { question: 'Qual é a diferença entre fetch e pull?', options: ['O pull faz fetch e depois integra; o fetch só traz as novidades', 'São iguais', 'O fetch integra automaticamente', 'O pull só funciona no GitHub'], answer: 0, explanation: 'O pull combina fetch e merge; o fetch apenas atualiza as referências remotas.' },
      { question: 'Porque não se deve fazer rebase de ramos partilhados?', options: ['Porque reescreve o histórico que outros já têm', 'Porque é mais lento', 'Porque apaga o repositório', 'Porque não funciona'], answer: 0, explanation: 'O rebase reescreve commits, causando divergências para quem já os tinha.' },
      { question: 'Qual comando cria um commit que anula outro, sem reescrever história?', options: ['revert', 'reset --hard', 'rebase', 'clean'], answer: 0, explanation: 'O revert cria um novo commit que desfaz as alterações de outro, sendo seguro em ramos partilhados.' }
    ]
  },
  {
    id: 'linux',
    title: 'Linux e Linha de Comandos',
    keys: ['linux', 'bash', 'shell', 'terminal', 'linha de comandos', 'ubuntu', 'unix', 'script bash', 'administracao de sistemas'],
    summary: 'Trabalhar com o sistema operativo Linux: sistema de ficheiros, permissões, processos, shell, scripting e administração básica.',
    topics: [
      { name: 'O sistema de ficheiros', explanation: 'No Linux tudo é um ficheiro, incluindo dispositivos e ligações. A raiz é /, e diretórios como /etc, /var, /home e /usr têm papéis definidos. Compreender esta hierarquia é o primeiro passo para administrar qualquer sistema.' },
      { name: 'Navegação e manipulação de ficheiros', explanation: 'Comandos como ls, cd, cp, mv, rm, mkdir e find permitem navegar e manipular ficheiros. As ligações simbólicas apontam para outros caminhos. Cuidado com rm -rf: não há caixote do lixo na linha de comandos.' },
      { name: 'Permissões e propriedade', explanation: 'Cada ficheiro tem dono, grupo e permissões de leitura, escrita e execução para três categorias. O chmod altera permissões, o chown altera o dono. O princípio do menor privilégio recomenda dar apenas as permissões necessárias.' },
      { name: 'Processos e sinais', explanation: 'Os processos têm um identificador (PID) e podem ser geridos com ps, top, kill e jobs. Os sinais comunicam com os processos: SIGTERM pede término, SIGKILL força. Os processos em primeiro plano e em segundo plano afetam o terminal.' },
      { name: 'Entrada, saída e encadeamento', explanation: 'Cada programa tem entrada padrão, saída padrão e erro padrão. O encadeamento (pipe) liga a saída de um comando à entrada de outro. Redirecionamentos (>, >>, 2>) e filtros como grep, sort e wc tornam a linha de comandos muito poderosa.' },
      { name: 'A shell e variáveis de ambiente', explanation: 'A shell interpreta os comandos e permite variáveis, aliases e funções. As variáveis de ambiente, como PATH, definem o comportamento dos programas. O ficheiro .bashrc personaliza a sessão de cada utilizador.' },
      { name: 'Scripting em Bash', explanation: 'Um script Bash automatiza tarefas com variáveis, condições, ciclos e funções. O tratamento de erros com set -e e códigos de saída torna os scripts fiáveis. Os scripts são a base da automação de sistemas.' },
      { name: 'Gestão de pacotes e serviços', explanation: 'Os gestores de pacotes, como apt, dnf ou pacman, instalam e atualizam software. Os serviços gerem-se com systemd e systemctl. Manter o sistema atualizado é essencial para a segurança.' },
      { name: 'Rede e diagnóstico', explanation: 'Comandos como ip, ping, curl, ss e dig diagnosticam a rede. O SSH permite acesso remoto seguro e o scp e o rsync copiam ficheiros entre máquinas. Compreender portas e ligações ajuda a resolver problemas.' },
      { name: 'Administração e boas práticas', explanation: 'Tarefas agendadas com cron, registos do sistema em /var/log e monitorização de recursos são rotinas de administração. As cópias de segurança e a atualização regular previnem perdas. Automatizar e documentar reduz erros humanos.' }
    ],
    quiz: [
      { question: 'O que significa a permissão de execução num ficheiro?', options: ['Que o ficheiro pode ser executado como programa', 'Que pode ser lido', 'Que pode ser apagado', 'Que é um diretório'], answer: 0, explanation: 'A permissão de execução permite correr o ficheiro como programa ou script.' },
      { question: 'Para que serve o pipe (|) na linha de comandos?', options: ['Ligar a saída de um comando à entrada de outro', 'Apagar ficheiros', 'Criar diretórios', 'Reiniciar o sistema'], answer: 0, explanation: 'O pipe encadeia comandos, passando o resultado de um para o seguinte.' },
      { question: 'Qual sinal força o término imediato de um processo?', options: ['SIGKILL', 'SIGTERM', 'SIGHUP', 'SIGINT'], answer: 0, explanation: 'SIGKILL termina o processo sem lhe dar oportunidade de se limpar.' }
    ]
  },
  {
    id: 'redes',
    title: 'Redes de Computadores',
    keys: ['redes', 'rede', 'tcp', 'ip', 'http', 'dns', 'protocolos', 'network', 'networking', 'subnet', 'routing', 'osi'],
    summary: 'Compreender como os computadores comunicam: modelo OSI, TCP/IP, endereçamento, DNS, HTTP, routing e segurança de redes.',
    topics: [
      { name: 'O modelo em camadas', explanation: 'As redes organizam-se em camadas para separar responsabilidades. O modelo OSI tem sete camadas, do físico à aplicação; o modelo TCP/IP agrupa-as em quatro. Cada camada presta serviços à de cima e usa a de baixo, o que permite substituir tecnologias sem afetar as restantes.' },
      { name: 'Endereçamento IP', explanation: 'Cada dispositivo tem um endereço IP que o identifica na rede. Os endereços dividem-se em rede e host através da máscara de sub-rede. O IPv6 resolve a escassez do IPv4, oferecendo um espaço de endereços praticamente inesgotável.' },
      { name: 'TCP e UDP', explanation: 'O TCP garante entrega ordenada e fiável, com estabelecimento de ligação e controlo de congestionamento. O UDP é mais simples e rápido, sem garantias, adequado a vídeo e jogos em tempo real. A escolha depende de se a fiabilidade é mais importante que a latência.' },
      { name: 'DNS', explanation: 'O DNS traduz nomes legíveis, como exemplo.com, em endereços IP. Funciona de forma hierárquica e distribuída, com servidores raiz, de topo e autoritativos. As respostas são guardadas em cache para reduzir latência e carga.' },
      { name: 'HTTP e HTTPS', explanation: 'O HTTP é o protocolo da web, com métodos, cabeçalhos e códigos de estado. O HTTPS acrescenta TLS, garantindo confidencialidade, integridade e autenticação do servidor. Os certificados e as autoridades certificadoras sustentam esta confiança.' },
      { name: 'Encaminhamento e comutação', explanation: 'Os routers encaminham pacotes entre redes com base em tabelas de rotas; os switches ligam dispositivos dentro da mesma rede. Protocolos como o BGP ligam as redes que formam a Internet. NAT permite que vários dispositivos partilhem um endereço público.' },
      { name: 'Portas e sockets', explanation: 'As portas identificam serviços dentro de um dispositivo; as portas bem conhecidas vão até 1023. Um socket é a combinação de endereço IP e porta, identificando uma ligação. As firewalls filtram tráfego por porta, endereço e protocolo.' },
      { name: 'Segurança de redes', explanation: 'A cifra protege os dados em trânsito; a VPN cria um túnel seguro sobre redes inseguras. As firewalls, a segmentação e a deteção de intrusões reduzem a superfície de ataque. Nunca se deve confiar numa rede pública.' },
      { name: 'Wi-Fi e redes sem fios', explanation: 'As redes sem fios usam rádio e partilham o meio, o que exige gestão de colisões. A segurança evoluiu de WEP, inseguro, para WPA2 e WPA3. A frequência e o número de canais afetam o alcance e a interferência.' },
      { name: 'Diagnóstico e ferramentas', explanation: 'Ferramentas como ping, traceroute, nslookup, tcpdump e Wireshark permitem medir e inspecionar o tráfego. Analisar pacotes é a forma mais direta de resolver problemas de rede. Compreender os protocolos é o que permite interpretar os resultados.' }
    ],
    quiz: [
      { question: 'Qual é a principal diferença entre TCP e UDP?', options: ['O TCP garante entrega fiável; o UDP é mais rápido mas sem garantias', 'O UDP é mais fiável', 'São iguais', 'O TCP só funciona em redes locais'], answer: 0, explanation: 'O TCP garante ordem e fiabilidade; o UDP privilegia a velocidade e a baixa latência.' },
      { question: 'Para que serve o DNS?', options: ['Traduzir nomes em endereços IP', 'Cifrar o tráfego', 'Encaminhar pacotes', 'Atribuir portas'], answer: 0, explanation: 'O DNS resolve nomes de domínio para endereços IP.' },
      { question: 'O que faz uma máscara de sub-rede?', options: ['Separa a parte de rede da parte de host num endereço IP', 'Cifra os pacotes', 'Atribui nomes', 'Abre portas'], answer: 0, explanation: 'A máscara indica quantos bits do endereço identificam a rede e quantos identificam o host.' }
    ]
  },
  {
    id: 'devops',
    title: 'DevOps, Cloud e Contentores',
    keys: ['devops', 'docker', 'kubernetes', 'ci cd', 'ci/cd', 'cloud', 'aws', 'azure', 'gcp', 'conteineres', 'contentores', 'infraestrutura', 'pipeline', 'deploy', 'terraform'],
    summary: 'Automatizar a entrega de software: contentores, integração e entrega contínuas, infraestrutura como código, orquestração e serviços cloud.',
    topics: [
      { name: 'Cultura DevOps', explanation: 'O DevOps aproxima desenvolvimento e operações para entregar software com mais frequência e menos risco. Assenta em automação, colaboração e feedback rápido. A meta é tornar a entrega uma rotina previsível, não um evento arriscado.' },
      { name: 'Contentores com Docker', explanation: 'Um contentor empacota a aplicação com as suas dependências, garantindo o mesmo comportamento em qualquer ambiente. Ao contrário de uma máquina virtual, partilha o kernel do sistema anfitrião, sendo mais leve. As imagens são construídas em camadas e versionadas.' },
      { name: 'Orquestração com Kubernetes', explanation: 'O Kubernetes gere contentores em cluster, tratando de escalonamento, rede, réplicas e recuperação automática. Descreve-se o estado desejado e o sistema converge para ele. É a plataforma padrão para aplicações distribuídas em produção.' },
      { name: 'Integração contínua', explanation: 'Na integração contínua, cada alteração de código é automaticamente compilada e testada. Isto deteta problemas cedo, quando são baratos de corrigir. Um pipeline bem definido corre análise estática, testes e construção de artefactos.' },
      { name: 'Entrega e implantação contínuas', explanation: 'A entrega contínua mantém o software sempre pronto a publicar; a implantação contínua publica automaticamente após os testes. Estratégias como blue-green e canary reduzem o risco, permitindo reverter rapidamente. A automação torna as publicações frequentes e seguras.' },
      { name: 'Infraestrutura como código', explanation: 'Ferramentas como Terraform e Ansible descrevem a infraestrutura em ficheiros versionados. Isto torna a infraestrutura reproduzível, auditável e reversível. Deixa de haver servidores configurados à mão, que ninguém sabe replicar.' },
      { name: 'Serviços cloud e modelos de serviço', explanation: 'IaaS fornece máquinas e redes; PaaS fornece plataformas de execução; SaaS fornece aplicações prontas. Serviços geridos, como bases de dados e filas, reduzem o trabalho operacional. O custo e o controlo variam entre modelos.' },
      { name: 'Observabilidade', explanation: 'Observabilidade reúne métricas, registos e rastreamento distribuído. Permite perceber o que se passa num sistema complexo antes de os utilizadores se queixarem. Alertas bem calibrados avisam das falhas reais sem gerar ruído.' },
      { name: 'Escalabilidade e resiliência', explanation: 'O escalonamento horizontal acrescenta instâncias e o vertical aumenta recursos de uma. O balanceamento de carga distribui pedidos e o isolamento evita falhas em cascata. Sistemas resilientes assumem que as componentes vão falhar.' },
      { name: 'Segurança na cadeia de entrega', explanation: 'Gerir segredos com cofres, assinar artefactos e analisar dependências protege a cadeia de entrega. O princípio do menor privilégio aplica-se a contas, pipelines e serviços. A segurança tem de ser parte do pipeline, não um passo final.' }
    ],
    quiz: [
      { question: 'Qual é a vantagem de usar contentores em vez de máquinas virtuais?', options: ['São mais leves porque partilham o kernel do anfitrião', 'São mais seguros por definição', 'Não precisam de sistema operativo', 'Ocupam mais espaço'], answer: 0, explanation: 'Os contentores partilham o kernel, pelo que são mais leves e arrancam mais depressa.' },
      { question: 'O que faz a integração contínua?', options: ['Compila e testa automaticamente cada alteração de código', 'Publica em produção sem testes', 'Cria imagens de disco', 'Gere a base de dados'], answer: 0, explanation: 'A integração contínua deteta problemas cedo, compilando e testando cada alteração.' },
      { question: 'Para que serve a infraestrutura como código?', options: ['Descrever a infraestrutura em ficheiros versionados e reproduzíveis', 'Acelerar a rede', 'Criar interfaces gráficas', 'Compilar aplicações'], answer: 0, explanation: 'Permite criar e gerir infraestrutura de forma automática, auditável e repetível.' }
    ]
  }
]
