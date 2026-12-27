export default [
  {
    t: 'single',
    d: 1,
    topics: [1],
    q: 'Qual destes tipos de dados em Python é mutável?',
    opts: ['list', 'tuple', 'str', 'int'],
    ans: 0,
    hint: 'Um tipo mutável pode ser alterado depois de criado.',
    why: 'As listas são mutáveis: podes adicionar, remover ou alterar elementos. As tuplas, strings e inteiros são imutáveis — qualquer "alteração" cria um objeto novo.'
  },
  {
    t: 'bool',
    d: 1,
    topics: [2],
    q: 'Um conjunto (set) em Python não permite elementos duplicados.',
    ansBool: true,
    why: 'Verdadeiro. O set garante unicidade dos elementos e, por isso, é ideal para remover duplicados e para testar pertença em tempo médio constante.'
  },
  {
    t: 'single',
    d: 2,
    topics: [2],
    q: 'O que devolve esta compreensão de lista?',
    code: 'quadrados = [n * n for n in range(4)]',
    opts: ['[0, 1, 4, 9]', '[1, 4, 9, 16]', '[0, 1, 2, 3]', '[4, 9, 16, 25]'],
    ans: 0,
    hint: 'O range(4) produz 0, 1, 2 e 3.',
    why: 'range(4) gera 0, 1, 2, 3 e cada um é elevado ao quadrado: 0, 1, 4, 9. Para obter [1,4,9,16] seria necessário range(1, 5).'
  },
  {
    t: 'multi',
    d: 2,
    topics: [3],
    q: 'Quais destas afirmações sobre funções em Python são verdadeiras?',
    opts: [
      'Podem receber argumentos com valor por omissão',
      'Podem aceitar um número variável de argumentos com *args e **kwargs',
      'As funções são objetos e podem ser passadas como argumentos',
      'Obrigam a declarar o tipo de retorno'
    ],
    ansMulti: [0, 1, 2],
    why: 'Python permite valores por omissão, argumentos variáveis e trata funções como objetos de primeira classe. As anotações de tipo são opcionais, não obrigatórias.'
  },
  {
    t: 'single',
    d: 2,
    topics: [5],
    q: 'Porque se recomenda usar "with open(...) as f" em vez de open(...) simples?',
    opts: [
      'Porque garante que o ficheiro é fechado mesmo que ocorra uma exceção',
      'Porque torna a leitura mais rápida',
      'Porque comprime o ficheiro automaticamente',
      'Porque impede a leitura de ficheiros grandes'
    ],
    ans: 0,
    why: 'O gestor de contexto (with) fecha o recurso automaticamente ao sair do bloco, mesmo em caso de erro. Sem ele, um erro pode deixar o ficheiro aberto e causar fugas de recursos.'
  },
  {
    t: 'fill',
    d: 2,
    topics: [7],
    q: 'Uma função que usa yield para produzir valores a pedido, um a um, chama-se ______.',
    accept: ['gerador', 'generator', 'geradora'],
    why: 'Os geradores produzem valores de forma preguiçosa com yield, poupando memória em grandes volumes de dados, porque não constroem a lista inteira em memória.'
  },
  {
    t: 'code',
    d: 2,
    topics: [1],
    q: 'O que é impresso?',
    code: 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))',
    opts: ['4', '3', '1', 'Dá erro'],
    ans: 0,
    hint: 'As listas são mutáveis e b aponta para o mesmo objeto que a.',
    why: 'b = a não copia a lista: ambas as variáveis referenciam o mesmo objeto. Ao adicionar 4 através de b, a lista original também muda, logo len(a) é 4.'
  },
  {
    t: 'single',
    d: 3,
    topics: [8],
    q: 'Porque é que as operações vetorizadas do NumPy são muito mais rápidas do que um ciclo em Python puro?',
    opts: [
      'Porque são executadas em código compilado sobre arrays contíguos, sem o custo por elemento do interpretador',
      'Porque usam menos memória',
      'Porque correm na placa gráfica obrigatoriamente',
      'Porque ignoram os tipos de dados'
    ],
    ans: 0,
    why: 'O NumPy executa as operações em código nativo sobre blocos contíguos de memória, evitando o overhead do interpretador por cada elemento. Isto pode ser dezenas de vezes mais rápido do que um ciclo Python.'
  },
  {
    t: 'multi',
    d: 3,
    topics: [9],
    q: 'Quais destas características distinguem o FastAPI do Flask?',
    opts: [
      'Suporte assíncrono nativo com async/await',
      'Documentação automática da API a partir das anotações de tipo',
      'Validação de dados com modelos de tipo',
      'Não permite definir rotas'
    ],
    ansMulti: [0, 1, 2],
    why: 'O FastAPI assenta em anotações de tipo para validar dados e gerar documentação automática, e suporta async nativamente. O Flask é síncrono por defeito e mais minimalista.'
  },
  {
    t: 'single',
    d: 2,
    topics: [4],
    q: 'Para que serve um ambiente virtual (venv) num projeto Python?',
    opts: [
      'Isolar as dependências do projeto das do sistema e de outros projetos',
      'Acelerar a execução do código',
      'Compilar o Python para código nativo',
      'Servir ficheiros web'
    ],
    ans: 0,
    why: 'O ambiente virtual isola as versões das bibliotecas de cada projeto, evitando conflitos. Sem ele, instalar um pacote para um projeto pode quebrar outro ou o sistema.'
  },
  {
    t: 'bool',
    d: 3,
    topics: [6],
    q: 'Em Python, o método __init__ é o construtor da classe e é chamado quando se cria uma instância.',
    ansBool: true,
    why: 'Verdadeiro. O __init__ inicializa os atributos da instância no momento da criação do objeto. Os métodos especiais (dunder) como __str__ e __eq__ personalizam o comportamento.'
  },
  {
    t: 'single',
    d: 3,
    topics: [10],
    q: 'Qual ferramenta serve para verificar os tipos de forma estática sem executar o código?',
    opts: ['mypy', 'pip', 'venv', 'pytest'],
    ans: 0,
    hint: 'As anotações de tipo só têm valor se alguém as verificar.',
    why: 'O mypy analisa as anotações de tipo e deteta inconsistências antes da execução. O pytest corre testes, o pip instala pacotes e o venv cria ambientes isolados.'
  },
  {
    t: 'order',
    d: 3,
    topics: [5],
    q: 'Ordena a sequência de tratamento de uma exceção com try/except/else/finally.',
    items: [
      'Tentar executar o bloco try',
      'Se ocorrer um erro, executar o except correspondente',
      'Se não ocorrer erro, executar o bloco else',
      'Executar sempre o bloco finally'
    ],
    why: 'O try tenta a operação; o except trata erros específicos; o else corre apenas se não houver erro; o finally corre sempre, mesmo com exceção, sendo ideal para libertar recursos.'
  },
  {
    t: 'code',
    d: 3,
    topics: [2],
    q: 'O que devolve este dicionário?',
    code: 'd = {"a": 1, "b": 2}\nd["a"] += 5\nreturn d.get("a", 0) + d.get("z", 100)',
    opts: ['106', '6', '100', 'Dá KeyError'],
    ans: 0,
    hint: 'O get devolve o valor por omissão quando a chave não existe.',
    why: 'd["a"] passa de 1 para 6. d.get("a",0) dá 6 e d.get("z",100) dá 100 porque a chave z não existe. A soma é 106. O get evita o KeyError.'
  },
  {
    t: 'multi',
    d: 2,
    topics: [8],
    q: 'Quais destas tarefas são típicas do pandas?',
    opts: [
      'Filtrar linhas de um DataFrame por condição',
      'Agrupar dados e calcular agregados',
      'Juntar dois DataFrames por uma chave',
      'Desenhar shaders para a GPU'
    ],
    ansMulti: [0, 1, 2],
    why: 'O pandas é a biblioteca de manipulação de dados tabulares: filtragem, agrupamento e junção. O desenho de shaders é do domínio dos gráficos, não do pandas.'
  }
]
