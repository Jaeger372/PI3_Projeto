export default [
  {
    t: 'single',
    d: 1,
    topics: [2],
    q: 'O que faz o comando chmod 755 num ficheiro?',
    opts: [
      'Dá leitura, escrita e execução ao dono e leitura e execução ao grupo e aos restantes',
      'Apaga o ficheiro',
      'Altera o dono do ficheiro',
      'Cria uma cópia de segurança'
    ],
    ans: 0,
    hint: 'Cada dígito representa dono, grupo e outros, somando 4 (leitura), 2 (escrita) e 1 (execução).',
    why: '7 = 4+2+1 (leitura, escrita, execução) para o dono; 5 = 4+1 (leitura e execução) para o grupo e para os outros. É a permissão típica de scripts e executáveis.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [3],
    q: 'O sinal SIGKILL (kill -9) permite que o processo o trate e faça limpeza antes de terminar.',
    ansBool: false,
    why: 'Falso. O SIGKILL não pode ser capturado nem ignorado: o processo é terminado imediatamente, sem oportunidade de limpeza. Para permitir tratamento usa-se SIGTERM.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'O que faz o operador | (pipe) na linha de comandos?',
    opts: [
      'Liga a saída padrão de um comando à entrada padrão de outro',
      'Executa dois comandos em paralelo sem relação',
      'Guarda a saída num ficheiro',
      'Envia o comando para segundo plano'
    ],
    ans: 0,
    hint: 'Permite encadear filtros.',
    why: 'O pipe encaminha a saída de um comando diretamente para a entrada do seguinte. É o que permite compor filtros como "cat log | grep erro | wc -l" sem ficheiros intermédios.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [2],
    q: 'Quais destes comandos alteram permissões ou propriedade de ficheiros?',
    opts: [
      'chmod',
      'chown',
      'chgrp',
      'cat'
    ],
    ansMulti: [0, 1, 2],
    why: 'chmod altera permissões, chown altera o dono e chgrp o grupo. O cat apenas mostra o conteúdo de ficheiros, não mexe em permissões.'
  },
  {
    t: 'code',
    d: 2,
    topics: [4],
    q: 'O que faz este encadeamento de comandos?',
    code: 'cat acesso.log | grep " 500 " | sort | uniq -c | sort -rn',
    opts: [
      'Conta linhas com erro 500, ordena por frequência e mostra as mais comuns no topo',
      'Apaga as linhas com erro 500',
      'Compila o ficheiro de log',
      'Envia o log por email'
    ],
    ans: 0,
    hint: 'uniq -c conta ocorrências e sort -rn ordena por número, decrescente.',
    why: 'O grep filtra as linhas com 500, o sort agrupa-as, o uniq -c conta repetições e o sort -rn ordena por frequência decrescente. É um padrão clássico de análise de logs.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [5],
    q: 'A variável de ambiente que indica onde a shell procura os executáveis chama-se ______.',
    accept: ['PATH', 'path'],
    why: 'O PATH é uma lista de diretórios onde a shell procura os programas. Se um comando não é encontrado, é normalmente porque o seu diretório não está no PATH.'
  },
  {
    t: 'single',
    d: 2,
    topics: [6],
    q: 'O que faz a instrução "set -e" no início de um script Bash?',
    opts: [
      'Faz o script terminar imediatamente se qualquer comando falhar',
      'Ativa o modo de depuração detalhado',
      'Imprime todas as variáveis',
      'Desliga a rede'
    ],
    ans: 0,
    hint: 'Torna os scripts mais seguros contra erros ignorados.',
    why: 'Com set -e, o script aborta ao primeiro comando que devolva um código de saída diferente de zero, evitando continuar com um estado inconsistente. É uma prática essencial de robustez.'
  },
  {
    t: 'single',
    d: 2,
    topics: [1],
    q: 'Qual é a diferença entre uma ligação simbólica (symlink) e uma ligação rígida (hard link)?',
    opts: [
      'A simbólica aponta para um caminho; a rígida aponta para o mesmo inode do ficheiro',
      'São idênticas',
      'A rígida só funciona em diretórios',
      'A simbólica apaga o ficheiro original'
    ],
    ans: 0,
    why: 'A ligação rígida cria outro nome para o mesmo inode, partilhando os dados. A simbólica é um atalho que aponta para um caminho e quebra se o alvo for movido ou apagado.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [0],
    q: 'Quais destes diretórios têm papéis bem definidos no sistema de ficheiros Linux?',
    opts: [
      '/etc para ficheiros de configuração',
      '/var para dados variáveis como logs',
      '/home para diretórios dos utilizadores',
      '/windows para o registo do sistema'
    ],
    ansMulti: [0, 1, 2],
    why: '/etc, /var e /home são diretórios padrão com papéis definidos. Não existe /windows no Linux; essa é uma estrutura do sistema Windows.'
  },
  {
    t: 'single',
    d: 3,
    topics: [7],
    q: 'Qual comando é usado para gerir serviços com o systemd?',
    opts: ['systemctl', 'apt', 'cron', 'lsblk'],
    ans: 0,
    why: 'O systemctl inicia, para e consulta serviços geridos pelo systemd. O apt instala pacotes, o cron agenda tarefas e o lsblk lista dispositivos de bloco.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [3],
    q: 'Executar um comando com & no fim envia-o para segundo plano, e o comando "jobs" lista os trabalhos em execução.',
    ansBool: true,
    why: 'Verdadeiro. O & coloca o processo em segundo plano e o jobs mostra os trabalhos dessa sessão. Os comandos fg e bg permitem trazê-los para primeiro plano ou retomá-los.'
  },
  {
    t: 'order',
    d: 3,
    topics: [4],
    q: 'Ordena o fluxo de dados num encadeamento de comandos.',
    items: [
      'O primeiro comando lê a entrada e escreve na saída padrão',
      'O pipe encaminha essa saída para a entrada do segundo comando',
      'O segundo comando processa os dados',
      'O resultado final é apresentado no terminal'
    ],
    why: 'Cada comando lê da entrada padrão e escreve na saída padrão; o pipe liga-os em sequência. Esta composição é o que torna a linha de comandos tão expressiva.'
  },
  {
    t: 'code',
    d: 3,
    topics: [8],
    q: 'O que faz este comando?',
    code: 'rsync -avz --delete origem/ destino/',
    opts: [
      'Sincroniza origem para destino, comprimindo e apagando no destino o que já não existe na origem',
      'Apaga a pasta destino inteira',
      'Envia os ficheiros por email',
      'Mostra apenas o tamanho das pastas'
    ],
    ans: 0,
    hint: 'O --delete remove no destino o que não existe na origem.',
    why: 'O rsync sincroniza de forma eficiente (só transfere diferenças), o -a preserva atributos, o -v é verboso, o -z comprime e o --delete mantém o destino espelhado. É a ferramenta padrão de cópias de segurança.'
  },
  {
    t: 'single',
    d: 2,
    topics: [8],
    q: 'Para que serve o SSH?',
    opts: [
      'Estabelecer ligações remotas seguras e cifradas a outra máquina',
      'Comprimir ficheiros',
      'Instalar pacotes de software',
      'Agendar tarefas periódicas'
    ],
    ans: 0,
    why: 'O SSH permite aceder a uma máquina remota com uma sessão cifrada, transferir ficheiros (scp, rsync) e encaminhar portas. É a base da administração remota segura.'
  }
]
