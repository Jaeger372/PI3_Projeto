export default [
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'Qual destas medidas é mais robusta à presença de valores extremos (outliers)?',
    opts: ['A mediana', 'A média aritmética', 'A soma', 'O valor máximo'],
    ans: 0,
    hint: 'Pensa em qual medida divide os dados a meio.',
    why: 'A mediana é o valor central e não é arrastada por valores extremos. A média soma todos os valores e por isso é sensível a outliers, sobretudo em distribuições assimétricas.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [5],
    q: 'Uma correlação forte entre duas variáveis prova que uma causa a outra.',
    ansBool: false,
    why: 'Falso. Correlação mede associação, não causalidade. Pode haver um confundidor a influenciar ambas, ou a relação pode ser coincidente. Estabelecer causalidade exige desenho experimental ou métodos causais.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'O teorema de Bayes permite calcular:',
    opts: [
      'A probabilidade de uma causa dado um efeito observado',
      'A média de uma amostra',
      'O desvio padrão de uma população',
      'O tamanho ideal de uma base de dados'
    ],
    ans: 0,
    hint: 'Relaciona probabilidades condicionais nos dois sentidos.',
    why: 'O teorema de Bayes inverte a condicional: a partir da probabilidade do efeito dada a causa, calcula a probabilidade da causa dado o efeito observado. É a base dos classificadores bayesianos.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas são decisões válidas para tratar valores em falta?',
    opts: [
      'Remover as linhas afetadas quando são poucas',
      'Imputar com a média, a mediana ou a moda',
      'Marcar a ausência com uma categoria própria',
      'Ignorar o problema e analisar como se não existisse'
    ],
    ansMulti: [0, 1, 2],
    why: 'Remover, imputar ou marcar são abordagens documentadas e defensáveis. Ignorar os valores em falta introduz viés e distorce os resultados, sendo a pior opção.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Que tipo de gráfico é mais adequado para mostrar a evolução de uma variável ao longo do tempo?',
    opts: ['Gráfico de linhas', 'Gráfico circular', 'Diagrama de dispersão', 'Histograma'],
    ans: 0,
    hint: 'Pensa na leitura de tendências temporais.',
    why: 'O gráfico de linhas evidencia a tendência ao longo do tempo. O circular compara partes de um todo, o de dispersão mostra relações entre variáveis e o histograma a distribuição de frequências.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [6],
    q: 'Um modelo que relaciona uma variável dependente com uma ou mais independentes através de uma reta chama-se regressão ______.',
    accept: ['linear', 'lineares'],
    why: 'A regressão linear estima a reta que melhor se ajusta aos dados. Os coeficientes indicam o efeito de cada variável independente sobre a dependente.'
  },
  {
    t: 'code',
    d: 2,
    topics: [1],
    q: 'Qual é a média deste conjunto de dados?',
    code: 'const dados = [10, 12, 14, 16, 18]\nconst media = dados.reduce((a, b) => a + b, 0) / dados.length',
    opts: ['14', '12', '16', '70'],
    ans: 0,
    hint: 'Soma todos os valores e divide pelo número de elementos.',
    why: 'A soma é 70 e há 5 valores, logo a média é 14. Coincide aqui com a mediana porque os dados são simétricos.'
  },
  {
    t: 'single',
    d: 2,
    topics: [8],
    q: 'Num conjunto muito desequilibrado (95% de uma classe), porque é enganadora a exatidão isolada?',
    opts: [
      'Porque um modelo que prevê sempre a classe maioritária acerta 95% sem ser útil',
      'Porque a exatidão nunca se pode calcular',
      'Porque os dados estão errados',
      'Porque a média engana'
    ],
    ans: 0,
    why: 'Com classes desequilibradas, prever sempre a maioritária dá uma exatidão alta mas nenhum valor prático. É por isso que se usam a matriz de confusão, a precisão, a sensibilidade e a pontuação F1.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destas métricas são úteis para avaliar um classificador?',
    opts: [
      'Precisão (quantos dos previstos positivos estão corretos)',
      'Sensibilidade (quantos dos positivos reais foram detetados)',
      'Pontuação F1 (média harmónica de precisão e sensibilidade)',
      'O tamanho do ficheiro do modelo'
    ],
    ansMulti: [0, 1, 2],
    why: 'Precisão, sensibilidade e F1 descrevem o desempenho sob diferentes ângulos, sobretudo em dados desequilibrados. O tamanho do ficheiro não mede qualidade preditiva.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [3],
    q: 'As decisões tomadas na limpeza dos dados devem ser documentadas e reproduzíveis.',
    ansBool: true,
    why: 'Verdadeiro. As decisões de limpeza afetam diretamente os resultados. Documentá-las e torná-las reproduzíveis garante que a análise pode ser auditada e repetida por outra pessoa.'
  },
  {
    t: 'single',
    d: 3,
    topics: [7],
    q: 'Qual é a principal diferença entre classificação e agrupamento (clustering)?',
    opts: [
      'A classificação prevê categorias conhecidas; o agrupamento descobre grupos sem rótulos',
      'São a mesma técnica',
      'O agrupamento só usa números',
      'A classificação não precisa de dados'
    ],
    ans: 0,
    why: 'Na classificação existem rótulos de treino e o modelo aprende a prever a categoria. No agrupamento não há rótulos: o algoritmo procura estrutura e forma grupos por semelhança.'
  },
  {
    t: 'order',
    d: 3,
    topics: [0],
    q: 'Ordena as fases típicas de um projeto de ciência de dados.',
    items: [
      'Definir a pergunta e recolher os dados',
      'Limpar e preparar os dados',
      'Explorar, visualizar e modelar',
      'Comunicar os resultados'
    ],
    why: 'A pergunta orienta a recolha; a limpeza prepara os dados; a exploração e a modelação extraem conhecimento; a comunicação fecha o ciclo. A limpeza costuma consumir a maior parte do tempo.'
  },
  {
    t: 'single',
    d: 3,
    topics: [9],
    q: 'Porque é que o viés nos dados é uma preocupação ética em ciência de dados?',
    opts: [
      'Porque produz decisões injustas ou discriminatórias quando os modelos são aplicados',
      'Porque torna os cálculos mais lentos',
      'Porque ocupa mais memória',
      'Porque impede a visualização'
    ],
    ans: 0,
    why: 'Se os dados refletem preconceitos históricos, os modelos aprendem-nos e amplificam-nos, gerando decisões injustas. Reconhecer e mitigar o viés é uma responsabilidade de quem trabalha com dados.'
  },
  {
    t: 'code',
    d: 3,
    topics: [1],
    q: 'Qual é a mediana deste conjunto?',
    code: 'const dados = [3, 7, 8, 12, 40, 55]\nconst ordenado = dados.slice().sort((a, b) => a - b)\nconst meio = ordenado.length / 2\nconst mediana = (ordenado[meio - 1] + ordenado[meio]) / 2',
    opts: ['10', '12', '8', '40'],
    ans: 0,
    hint: 'Com um número par de elementos, a mediana é a média dos dois centrais.',
    why: 'Os dois valores centrais são 8 e 12; a sua média é 10. Repara que a mediana (10) é muito menor do que a média (20,8), por causa dos valores extremos 40 e 55.'
  }
]
