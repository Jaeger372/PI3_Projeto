export default [
  {
    t: 'single',
    d: 1,
    topics: [0],
    q: 'O que distingue o marketing digital do marketing tradicional?',
    opts: [
      'Usa canais online e permite medir resultados com precisão',
      'É sempre mais barato',
      'Não precisa de público-alvo',
      'Funciona sem conteúdo'
    ],
    ans: 0,
    hint: 'Pensa na diferença entre um cartaz e um anúncio online.',
    why: 'O marketing digital usa canais online (redes sociais, motores de busca, email) e, sobretudo, permite medir com precisão o que funciona, ao contrário dos meios tradicionais.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [0],
    q: 'Antes de escolher os canais, é fundamental definir o público-alvo e os objetivos.',
    ansBool: true,
    why: 'Verdadeiro. Sem saber a quem nos dirigimos e o que queremos alcançar, qualquer estratégia é um tiro no escuro. Público e objetivos orientam todas as decisões seguintes.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'Qual é a melhor forma de definir um objetivo de marketing útil?',
    opts: [
      'Ser específico, mensurável e com prazo',
      'Ser o mais vago possível',
      'Não ter prazo',
      'Focar-se apenas em gostos nas redes'
    ],
    ans: 0,
    hint: 'Um objetivo que não se pode medir não se pode avaliar.',
    why: 'Objetivos úteis são específicos, mensuráveis e com prazo (por exemplo, "aumentar 20% as subscrições em três meses"). Objetivos vagos não permitem avaliar resultados.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [2],
    q: 'Quais destas características tornam um conteúdo de marketing mais eficaz?',
    opts: [
      'Resolve um problema concreto do público',
      'Tem um título claro e apelativo',
      'Está adaptado ao canal onde é publicado',
      'Fala apenas da marca e dos seus produtos'
    ],
    ansMulti: [0, 1, 2],
    why: 'Conteúdo que resolve problemas, tem bom título e respeita o formato do canal funciona melhor. Falar apenas de si afasta o público — o foco deve estar no valor para quem lê.'
  },
  {
    t: 'order',
    d: 3,
    topics: [3],
    q: 'Ordena os passos para construir uma comunidade nas redes sociais.',
    items: [
      'Escolher as redes onde está o público certo',
      'Publicar conteúdo útil com regularidade',
      'Responder e conversar com quem interage',
      'Analisar resultados e ajustar a estratégia'
    ],
    why: 'A comunidade constrói-se por etapas: escolher o canal certo, publicar com regularidade, conversar de verdade com as pessoas e ajustar com base nos dados. Sem conversa não há comunidade.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'O que é SEO no contexto do marketing?',
    opts: [
      'Otimizar o site para aparecer bem nos resultados de pesquisa, sem pagar por cliques',
      'Comprar anúncios pagos',
      'Enviar emails em massa',
      'Criar vídeos'
    ],
    ans: 0,
    hint: 'SEO é tráfego orgânico, ou seja, não pago.',
    why: 'O SEO é o conjunto de práticas que melhora a posição do site nos resultados de pesquisa, trazendo tráfego orgânico (não pago) e mais duradouro.'
  },
  {
    t: 'bool',
    d: 2,
    topics: [4],
    q: 'O tráfego obtido por SEO é orgânico, ao contrário do tráfego de anúncios pagos.',
    ansBool: true,
    why: 'Verdadeiro. SEO gera tráfego orgânico porque não se paga por cada clique. É mais lento a construir, mas tende a ser mais sustentável e barato a longo prazo.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Qual é a principal vantagem da publicidade paga (ads)?',
    opts: [
      'Alcançar rapidamente um público segmentado',
      'Ser sempre gratuita',
      'Não precisar de orçamento',
      'Não precisar de medição'
    ],
    ans: 0,
    why: 'A publicidade paga permite alcançar depressa públicos muito específicos e testar mensagens. Em troca, exige orçamento e uma medição cuidada para não desperdiçar dinheiro.'
  },
  {
    t: 'single',
    d: 3,
    topics: [6],
    q: 'O que torna um email de marketing eficaz?',
    opts: [
      'Assunto claro, conteúdo relevante e um pedido de ação evidente',
      'Assunto vago e texto enorme',
      'Enviar sem autorização do destinatário',
      'Sem forma de cancelar a subscrição'
    ],
    ans: 0,
    hint: 'O destinatário deve perceber em segundos porque vale a pena abrir.',
    why: 'Um bom email tem assunto apelativo, conteúdo relevante para quem recebe e uma ação clara (o que fazer a seguir). Enviar sem consentimento é spam e prejudica a marca.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [7],
    q: 'O que caracteriza uma boa página de destino (landing page)?',
    opts: [
      'Uma mensagem única e clara, alinhada com o anúncio de origem',
      'Uma chamada para ação bem visível',
      'Sem distrações nem ligações desnecessárias',
      'Muitas opções diferentes para o visitante se perder'
    ],
    ansMulti: [0, 1, 2],
    why: 'Uma página de destino eficaz tem uma mensagem única, uma ação clara e o mínimo de distrações. Demasiadas opções dispersam a atenção e baixam a conversão.'
  },
  {
    t: 'single',
    d: 2,
    topics: [8],
    q: 'O que mede a taxa de conversão?',
    opts: [
      'A percentagem de visitantes que realizam a ação pretendida',
      'O número total de visitas',
      'O tempo de carregamento do site',
      'O número de seguidores'
    ],
    ans: 0,
    hint: 'Conversão = ação pretendida realizada.',
    why: 'A taxa de conversão é a percentagem de pessoas que completam a ação desejada (compra, subscrição, contacto). É uma das métricas mais importantes porque liga diretamente o esforço ao resultado.'
  },
  {
    t: 'code',
    d: 3,
    topics: [8],
    q: 'Se 200 pessoas visitam uma página e 10 subscrevem, qual é a taxa de conversão?',
    opts: ['5%', '20%', '2%', '10%'],
    ans: 0,
    why: '10 ÷ 200 = 0,05, ou seja, 5%. A taxa de conversão é sempre a razão entre conversões e visitas.'
  },
  {
    t: 'order',
    d: 3,
    topics: [9],
    q: 'Ordena o ciclo de otimização com testes A/B.',
    items: [
      'Definir a hipótese e a métrica a medir',
      'Criar duas versões que diferem num só elemento',
      'Mostrar cada versão a uma parte do público',
      'Escolher a versão com melhores resultados'
    ],
    why: 'O teste A/B compara duas versões que diferem apenas num elemento, mede a mesma métrica e deixa os dados decidir. Alterar vários elementos ao mesmo tempo torna impossível saber o que causou a diferença.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [9],
    q: 'Num teste A/B é boa prática mudar vários elementos ao mesmo tempo para ir mais depressa.',
    ansBool: false,
    why: 'Falso. Se se mudarem vários elementos, não se sabe qual deles causou o resultado. Um teste A/B válido altera apenas uma variável de cada vez.'
  },
  {
    t: 'single',
    d: 3,
    topics: [10],
    q: 'Porque é importante um plano de marketing e não apenas ações soltas?',
    opts: [
      'Dá coerência às ações e permite avaliar o progresso face aos objetivos',
      'Porque é obrigatório por lei',
      'Porque substitui o produto',
      'Porque elimina a concorrência'
    ],
    ans: 0,
    why: 'Um plano dá coerência e liga cada ação a um objetivo mensurável. Ações soltas dispersam recursos e tornam impossível saber o que está a funcionar.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [10],
    q: 'Quais destas métricas são úteis para acompanhar uma estratégia digital?',
    opts: [
      'Taxa de conversão',
      'Custo por aquisição',
      'Origem do tráfego',
      'Cor preferida do designer'
    ],
    ansMulti: [0, 1, 2],
    why: 'Taxa de conversão, custo por aquisição e origem do tráfego medem o desempenho real. A cor preferida do designer não é uma métrica de marketing.'
  }
]
