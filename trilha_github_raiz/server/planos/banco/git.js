export default [
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'O que é um commit no Git?',
    opts: [
      'Um instantâneo do projeto com um identificador único que aponta para o commit anterior',
      'Uma cópia de segurança na nuvem',
      'Uma pasta temporária de trabalho',
      'Um tipo de conflito'
    ],
    ans: 0,
    hint: 'Cada commit encadeia-se no anterior formando o histórico.',
    why: 'Um commit é um instantâneo do estado do projeto, identificado por um hash e ligado ao commit anterior. Este encadeamento forma o grafo do histórico, base de merges, rebase e recuperação.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [2],
    q: 'O Git tem três zonas principais: diretório de trabalho, área de preparação (staging) e repositório.',
    ansBool: true,
    why: 'Verdadeiro. As alterações passam do diretório de trabalho para a área de preparação (com add) e só depois para o histórico (com commit). Isto permite escolher exatamente o que entra em cada commit.'
  },
  {
    t: 'single',
    d: 2,
    topics: [3],
    q: 'O que é um ramo (branch) no Git?',
    opts: [
      'Uma referência móvel a um commit que permite trabalhar em paralelo',
      'Uma cópia completa e independente do repositório',
      'Um ficheiro de configuração',
      'Um servidor remoto'
    ],
    ans: 0,
    why: 'Um ramo é apenas um ponteiro móvel para um commit. Criar um ramo é barato e permite desenvolver em paralelo sem afetar o principal, integrando depois com merge.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [5],
    q: 'Quais destas afirmações sobre o rebase são verdadeiras?',
    opts: [
      'Reescreve o histórico, reaplicando commits sobre outra base',
      'Produz um histórico linear',
      'Nunca deve ser usado em ramos já partilhados com outros',
      'Preserva sempre os hashes dos commits originais'
    ],
    ansMulti: [0, 1, 2],
    why: 'O rebase reaplica commits sobre outra base, criando um histórico linear, e reescreve os hashes. A regra de ouro é não reescrever história que outros já têm, pois causa divergências.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Quando ocorre um conflito de merge?',
    opts: [
      'Quando duas alterações tocam nas mesmas linhas e o Git não consegue decidir automaticamente',
      'Quando o repositório fica sem espaço',
      'Quando se cria um ramo novo',
      'Quando se clona um repositório'
    ],
    ans: 0,
    why: 'Um conflito surge quando alterações concorrentes incidem sobre as mesmas linhas. O Git marca a zona e cabe ao programador escolher o resultado. Commits pequenos reduzem a frequência de conflitos.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [6],
    q: 'O comando que traz as novidades do repositório remoto sem as aplicar ao teu ramo chama-se ______.',
    accept: ['fetch', 'git fetch'],
    why: 'O fetch descarrega as novidades do remoto para o repositório local sem alterar o teu ramo. O pull faz fetch seguido de merge, aplicando as alterações diretamente.'
  },
  {
    t: 'code',
    d: 2,
    topics: [7],
    q: 'Qual é o efeito deste comando?',
    code: 'git reset --hard HEAD~1',
    opts: [
      'Descarta o último commit e as alterações não confirmadas, movendo o ramo para o commit anterior',
      'Cria um novo commit que anula o último',
      'Envia o último commit para o remoto',
      'Cria um novo ramo'
    ],
    ans: 0,
    hint: 'A opção --hard descarta alterações no diretório de trabalho.',
    why: 'O reset --hard move o ramo para o commit anterior e descarta tudo o que não estava confirmado, incluindo alterações no diretório de trabalho. É destrutivo; para ramos partilhados usa-se revert.'
  },
  {
    t: 'single',
    d: 2,
    topics: [7],
    q: 'Qual é o método seguro para anular um commit num ramo já partilhado?',
    opts: ['git revert', 'git reset --hard', 'git clean -fd', 'git push --force'],
    ans: 0,
    why: 'O revert cria um novo commit que anula as alterações do anterior, sem reescrever o histórico. É seguro em ramos partilhados, ao contrário do reset --hard ou do push --force.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [8],
    q: 'Quais destas práticas melhoram a qualidade de um fluxo de trabalho em equipa?',
    opts: [
      'Pull requests com revisão de código antes de integrar',
      'Regras de proteção de ramos principais',
      'Commits pequenos e atómicos',
      'Fazer commit diretamente no ramo principal sem revisão'
    ],
    ansMulti: [0, 1, 2],
    why: 'Revisão por pull request, proteção de ramos e commits atómicos aumentam a qualidade e reduzem riscos. Fazer commit direto no principal sem revisão contorna estes controlos.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [9],
    q: 'Segredos como chaves de API devem ser versionados no Git para ficarem guardados.',
    ansBool: false,
    why: 'Falso. Nunca se versionam segredos: ficam no histórico para sempre e são um risco de segurança. Usa-se um ficheiro .gitignore para os excluir e cofres de segredos para os gerir.'
  },
  {
    t: 'single',
    d: 3,
    topics: [1],
    q: 'Para que serve o reflog?',
    opts: [
      'Recuperar commits aparentemente perdidos, registando o histórico das referências',
      'Comprimir o repositório',
      'Criar ramos automaticamente',
      'Enviar commits para o remoto'
    ],
    ans: 0,
    why: 'O reflog registra onde cada referência apontou ao longo do tempo, permitindo recuperar commits após um reset ou rebase mal executados. É uma rede de segurança valiosa.'
  },
  {
    t: 'order',
    d: 3,
    topics: [2],
    q: 'Ordena os passos de um fluxo básico de trabalho com Git.',
    items: [
      'Modificar ficheiros no diretório de trabalho',
      'Adicionar as alterações à área de preparação com git add',
      'Gravar um instantâneo com git commit',
      'Enviar os commits para o remoto com git push'
    ],
    why: 'As alterações nascem no diretório de trabalho, passam pela preparação, tornam-se commits no histórico local e só então são enviadas para o remoto com push.'
  },
  {
    t: 'single',
    d: 2,
    topics: [0],
    q: 'Porque se diz que o Git é um sistema de controlo de versões distribuído?',
    opts: [
      'Porque cada pessoa tem uma cópia completa do histórico no seu computador',
      'Porque só funciona com uma ligação à internet permanente',
      'Porque guarda apenas a última versão',
      'Porque exige um servidor central obrigatório'
    ],
    ans: 0,
    why: 'Num sistema distribuído, cada clone contém o histórico completo. Isto permite trabalhar offline, comparar versões e recuperar de falhas sem depender de um servidor central.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [9],
    q: 'Quais destes ficheiros ou pastas devem normalmente estar num .gitignore?',
    opts: [
      'node_modules',
      'Ficheiros de segredos (.env)',
      'Ficheiros gerados no build',
      'O código-fonte da aplicação'
    ],
    ansMulti: [0, 1, 2],
    why: 'Dependências pesadas, segredos e artefactos gerados não devem ser versionados. O código-fonte é precisamente o que se deve versionar.'
  },
  {
    t: 'code',
    d: 3,
    topics: [6],
    q: 'O que faz este comando?',
    code: 'git checkout -b feature/login',
    opts: [
      'Cria o ramo feature/login e muda imediatamente para ele',
      'Apaga o ramo feature/login',
      'Faz merge do ramo no principal',
      'Envia o ramo para o remoto'
    ],
    ans: 0,
    hint: 'A opção -b cria um ramo novo.',
    why: 'O checkout -b cria um novo ramo a partir do atual e muda para ele num só passo. É o equivalente a criar o ramo e depois fazer checkout. Permite começar a trabalhar isoladamente.'
  }
]
