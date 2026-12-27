export default [
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'O que distingue um endereço IPv4 de um IPv6?',
    opts: [
      'O IPv4 tem 32 bits; o IPv6 tem 128 bits e resolve a escassez de endereços',
      'O IPv4 é mais rápido',
      'O IPv6 só funciona em redes locais',
      'São o mesmo protocolo com nomes diferentes'
    ],
    ans: 0,
    hint: 'O tamanho do espaço de endereçamento é a diferença essencial.',
    why: 'O IPv4 usa 32 bits (cerca de 4 mil milhões de endereços) e esgotou-se; o IPv6 usa 128 bits, oferecendo um espaço praticamente inesgotável, além de simplificar o encaminhamento.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [2],
    q: 'O UDP garante a entrega ordenada e fiável dos pacotes, tal como o TCP.',
    ansBool: false,
    why: 'Falso. O UDP não garante entrega, ordem nem controlo de congestionamento. É mais simples e rápido, adequado a vídeo em direto e jogos em tempo real, onde a latência importa mais do que a fiabilidade.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'Qual é a função do DNS?',
    opts: [
      'Traduzir nomes legíveis, como exemplo.com, em endereços IP',
      'Cifrar o tráfego da web',
      'Comprimir imagens',
      'Atribuir endereços MAC'
    ],
    ans: 0,
    hint: 'Liga os nomes que as pessoas escrevem aos endereços que as máquinas usam.',
    why: 'O DNS é um sistema hierárquico e distribuído que resolve nomes em endereços IP. As respostas são guardadas em cache para reduzir latência e carga sobre os servidores autoritativos.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [4],
    q: 'O que o HTTPS acrescenta ao HTTP?',
    opts: [
      'Confidencialidade através de cifra',
      'Integridade dos dados em trânsito',
      'Autenticação do servidor por certificado',
      'Compressão automática das imagens'
    ],
    ansMulti: [0, 1, 2],
    why: 'O HTTPS usa TLS para garantir confidencialidade, integridade e autenticação do servidor através de certificados. A compressão de imagens é uma questão de formato, não do protocolo.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'O que é o NAT (Network Address Translation)?',
    opts: [
      'Permite que vários dispositivos partilhem um único endereço IP público',
      'Cifra o tráfego entre dois routers',
      'Resolve nomes de domínio',
      'Deteta colisões de pacotes'
    ],
    ans: 0,
    why: 'O NAT traduz endereços privados internos para um endereço público, permitindo que muitos dispositivos partilhem uma ligação. Foi essencial para prolongar a vida do IPv4.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [6],
    q: 'A combinação de um endereço IP com uma porta, que identifica uma ligação, chama-se ______.',
    accept: ['socket', 'sockets'],
    why: 'Um socket é identificado pela combinação de endereço IP e porta. É o ponto final de comunicação entre dois programas através da rede.'
  },
  {
    t: 'code',
    d: 2,
    topics: [5],
    q: 'Quantos hosts utilizáveis permite, no máximo, esta sub-rede?',
    code: 'Endereço: 192.168.1.0/24',
    opts: ['254', '256', '255', '128'],
    ans: 0,
    hint: 'Dois endereços ficam reservados para rede e broadcast.',
    why: 'Um /24 tem 2^(32-24) = 256 endereços. Subtraindo o endereço de rede e o de broadcast, sobram 254 hosts utilizáveis.'
  },
  {
    t: 'single',
    d: 2,
    topics: [0],
    q: 'Quantas camadas tem o modelo OSI e quantas o modelo TCP/IP?',
    opts: [
      'O OSI tem 7 camadas e o TCP/IP agrupa-as em 4',
      'Ambos têm 7',
      'O OSI tem 4 e o TCP/IP tem 7',
      'Ambos têm 5'
    ],
    ans: 0,
    why: 'O modelo OSI tem sete camadas (físico à aplicação); o modelo TCP/IP agrupa-as em quatro (acesso à rede, internet, transporte e aplicação). O modelo em camadas separa responsabilidades e permite substituir tecnologias.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destas ferramentas permitem inspecionar tráfego de rede?',
    opts: [
      'Wireshark',
      'tcpdump',
      'ping',
      'photoshop'
    ],
    ansMulti: [0, 1, 2],
    why: 'O Wireshark e o tcpdump capturam e analisam pacotes, e o ping testa a alcançabilidade de um host. O photoshop é uma ferramenta de edição de imagem, sem relação com redes.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [7],
    q: 'Uma VPN cria um túnel cifrado sobre uma rede insegura, protegendo os dados em trânsito.',
    ansBool: true,
    why: 'Verdadeiro. A VPN encapsula e cifra o tráfego, protegendo-o de interceção em redes públicas. Não torna, porém, o dispositivo imune a ataques na própria máquina.'
  },
  {
    t: 'single',
    d: 3,
    topics: [2],
    q: 'Porque é que um jogo multijogador em tempo real prefere UDP ao TCP?',
    opts: [
      'Porque uma retransmissão atrasada é pior do que perder um pacote de estado momentâneo',
      'Porque o UDP é mais seguro',
      'Porque o TCP não funciona em jogos',
      'Porque o UDP garante a ordem dos pacotes'
    ],
    ans: 0,
    why: 'Em jogos em tempo real, o estado é atualizado constantemente e um pacote antigo retransmitido é inútil. O UDP aceita perder pacotes para manter a latência baixa, sendo preferível à garantia de entrega do TCP.'
  },
  {
    t: 'single',
    d: 3,
    topics: [4],
    q: 'O que distingue um switch de um router?',
    opts: [
      'O switch liga dispositivos dentro da mesma rede; o router encaminha pacotes entre redes',
      'São o mesmo equipamento',
      'O router só funciona em redes sem fios',
      'O switch atribui endereços IP públicos'
    ],
    ans: 0,
    why: 'O switch comuta tramas dentro da mesma rede local, usando endereços MAC. O router liga redes diferentes, encaminhando pacotes com base em endereços IP e tabelas de rotas.'
  },
  {
    t: 'order',
    d: 3,
    topics: [3],
    q: 'Ordena os passos simplificados de uma resolução de nome DNS.',
    items: [
      'O cliente pergunta ao servidor DNS recursivo',
      'O servidor recursivo consulta o servidor raiz',
      'O servidor raiz indica o servidor de topo (TLD)',
      'O servidor autoritativo devolve o endereço IP'
    ],
    why: 'A resolução é hierárquica: o recursivo pergunta à raiz, que aponta para o TLD, que aponta para o autoritativo, que devolve o endereço. As respostas são depois guardadas em cache.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [9],
    q: 'Quais destas afirmações sobre portas são corretas?',
    opts: [
      'As portas bem conhecidas vão de 0 a 1023',
      'A porta 443 é usada tipicamente por HTTPS',
      'Uma firewall pode filtrar tráfego por porta',
      'As portas identificam o endereço físico da placa de rede'
    ],
    ansMulti: [0, 1, 2],
    why: 'As portas bem conhecidas vão até 1023, a 443 corresponde ao HTTPS e as firewalls filtram por porta. O endereço físico é o MAC, não a porta.'
  }
]
