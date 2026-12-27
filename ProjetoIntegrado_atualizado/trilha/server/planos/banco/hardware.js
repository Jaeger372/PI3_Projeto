export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'O que caracteriza o modelo de von Neumann?',
    opts: [
      'Instruções e dados partilham a mesma memória, criando um gargalo',
      'Existem dois processadores independentes',
      'Não utiliza memória',
      'Só funciona com caches'
    ],
    ans: 0,
    hint: 'Pensa onde vivem as instruções e os dados.',
    why: 'No modelo de von Neumann, instruções e dados residem na mesma memória e usam o mesmo canal, o que limita o débito — o chamado gargalo de von Neumann. Arquiteturas Harvard separam-nos.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [4],
    q: 'Um microcontrolador integra processador, memória e periféricos num único chip.',
    ansBool: true,
    why: 'Verdadeiro. Ao contrário de um computador de propósito geral, o microcontrolador junta tudo num chip, o que o torna adequado a sistemas embarcados com recursos limitados.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'Porque é que os registos e as caches tornam os programas mais rápidos?',
    opts: [
      'Porque exploram a localidade espacial e temporal dos acessos à memória',
      'Porque aumentam a capacidade do disco',
      'Porque comprimem os dados',
      'Porque desligam a RAM'
    ],
    ans: 0,
    hint: 'Pensa em como os programas tendem a reutilizar os mesmos dados.',
    why: 'A hierarquia de memória funciona porque os programas acedem repetidamente a dados próximos (localidade espacial) e recentes (temporal). As caches aproveitam isso para servir acessos a partir de memória mais rápida.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas portas lógicas produzem saída 1 apenas quando todas as entradas são 1?',
    opts: [
      'AND',
      'NAND',
      'OR',
      'NOR'
    ],
    ansMulti: [0],
    why: 'Só a porta AND exige todas as entradas a 1 para dar 1. A NAND é a sua negação, a OR dá 1 se alguma entrada for 1 e a NOR é a negação da OR.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'Qual protocolo embarcado usa apenas dois fios e permite vários dispositivos no mesmo barramento?',
    opts: ['I2C', 'SPI', 'UART', 'USB'],
    ans: 0,
    hint: 'É conhecido por usar uma linha de dados e uma de relógio.',
    why: 'O I2C usa duas linhas (dados e relógio) e endereça vários dispositivos no mesmo barramento. O SPI é mais rápido mas usa quatro fios; o UART é ponto a ponto.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [5],
    q: 'O componente que converte um sinal analógico contínuo num valor digital discreto chama-se conversor analógico-______.',
    accept: ['digital', 'digitais'],
    why: 'O conversor analógico-digital (ADC) traduz sinais contínuos do mundo físico em valores discretos que o microcontrolador processa. O conversor digital-analógico faz o inverso.'
  },
  {
    t: 'code',
    d: 2,
    topics: [5],
    q: 'Que tensão representa este valor lido por um ADC de 10 bits a 5 V?',
    code: 'const leitura = 512\nconst bits = 10\nconst vref = 5\nconst maxValor = Math.pow(2, bits) - 1\nconst tensao = (leitura / maxValor) * vref',
    opts: ['Aproximadamente 2,5 V', 'Aproximadamente 5 V', 'Aproximadamente 1 V', '0 V'],
    ans: 0,
    hint: 'Metade da escala corresponde a metade da tensão de referência.',
    why: 'Um ADC de 10 bits tem 1023 níveis. A leitura 512 está a meio da escala, logo a tensão é aproximadamente metade de 5 V, ou seja, cerca de 2,5 V.'
  },
  {
    t: 'single',
    d: 2,
    topics: [7],
    q: 'O que distingue um sistema em tempo real?',
    opts: [
      'Tem prazos que, se falhados, comprometem o seu funcionamento correto',
      'Corre sempre no máximo de velocidade',
      'Não tem sistema operativo',
      'Só usa microcontroladores'
    ],
    ans: 0,
    why: 'Num sistema em tempo real, o cumprimento de prazos é um requisito de correção, não um objetivo de desempenho. Nos sistemas críticos, o pior caso importa mais do que a média.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destas técnicas reduzem o consumo energético de um dispositivo embarcado?',
    opts: [
      'Usar modos de sono quando não há trabalho',
      'Reduzir a frequência do processador quando possível',
      'Desligar periféricos inativos',
      'Manter o ecrã sempre no máximo brilho'
    ],
    ansMulti: [0, 1, 2],
    why: 'Modos de sono, redução de frequência e desligar periféricos poupam energia e prolongam a autonomia. Manter o ecrã no brilho máximo é um dos maiores consumos.'
  },
  {
    t: 'single',
    d: 3,
    topics: [1],
    q: 'O que é o pipeline de instruções num processador?',
    opts: [
      'Sobrepor as fases de busca, descodificação e execução de várias instruções',
      'Guardar todas as instruções em disco',
      'Executar uma instrução de cada vez sem sobreposição',
      'Comprimir o código executável'
    ],
    ans: 0,
    why: 'O pipeline divide o processamento de uma instrução em fases e sobrepõe instruções diferentes em fases distintas, aumentando o débito. Introduz riscos de dependência e previsão de saltos.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [9],
    q: 'A segurança é crítica em dispositivos IoT, porque um dispositivo comprometido pode servir de porta de entrada para toda a rede.',
    ansBool: true,
    why: 'Verdadeiro. Dispositivos IoT com firmware desatualizado e credenciais fracas são alvos frequentes. Um deles comprometido pode ser usado para atacar a rede ou integrar uma botnet.'
  },
  {
    t: 'order',
    d: 3,
    topics: [1],
    q: 'Ordena o ciclo básico de execução de uma instrução pela CPU.',
    items: [
      'Buscar a instrução na memória',
      'Descodificar a instrução',
      'Executar a operação',
      'Guardar o resultado'
    ],
    why: 'A CPU busca, descodifica, executa e guarda. Compreender este ciclo explica porque as caches e o pipeline melhoram o desempenho.'
  },
  {
    t: 'single',
    d: 3,
    topics: [2],
    q: 'Porque é que o código com acesso sequencial à memória é, em geral, mais rápido?',
    opts: [
      'Porque aproveita a localidade espacial, carregando blocos contíguos para a cache',
      'Porque usa menos instruções',
      'Porque não precisa de memória',
      'Porque desativa o pipeline'
    ],
    ans: 0,
    why: 'Quando os acessos são contíguos, a cache carrega linhas inteiras que serão usadas a seguir, reduzindo as idas à memória lenta. Acessos dispersos causam muitos falhanços de cache.'
  },
  {
    t: 'code',
    d: 3,
    topics: [3],
    q: 'Que valor resulta deste circuito lógico?',
    code: 'const a = 1\nconst b = 0\nconst c = 1\nconst resultado = (a && b) || (c && !b)',
    opts: ['1', '0', 'true e false', 'Dá erro'],
    ans: 0,
    hint: 'Avalia por partes: (a AND b) e (c AND NOT b).',
    why: '(1 AND 0) = 0 e (1 AND NOT 0) = 1. A OR entre eles dá 1. Este tipo de raciocínio está na base do desenho de circuitos digitais.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [5],
    q: 'Quais destes são atuadores e não sensores?',
    opts: [
      'Motor elétrico',
      'Relé',
      'Ecrã',
      'Termómetro'
    ],
    ansMulti: [0, 1, 2],
    why: 'Motores, relés e ecrãs atuam sobre o mundo físico. O termómetro é um sensor, porque mede uma grandeza em vez de a produzir.'
  }
]
