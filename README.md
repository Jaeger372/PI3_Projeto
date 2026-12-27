# Trilha — Gerador de Planos de Estudo

**Projeto Integrado 3**

Aplicação web onde qualquer utilizador — estudante, autodidata ou curioso — escreve o que quer
aprender e recebe, do zero e na hora, um plano de estudos completo e estruturado, dividido por
dias, acompanhado de tópicos explicativos e mini-quizzes para testar os conhecimentos.

O projeto foi desenvolvido com as tecnologias estudadas de forma autónoma:
**React** (frontend) e **Node.js** (backend), com **Supabase** como base de dados.

---

## Índice

- [O que faz](#o-que-faz)
- [Funcionalidades](#funcionalidades)
- [Áreas curriculares](#áreas-curriculares)
- [Sistema de quizzes](#sistema-de-quizzes)
- [Páginas](#páginas)
- [API](#api)
- [Arquitetura](#arquitetura)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Base de dados](#base-de-dados)
- [Como usar](#como-usar)
- [Instalação e execução](#instalação-e-execução)
- [Tecnologias](#tecnologias)

---

## O que faz

1. O utilizador escreve o tema que quer aprender (por exemplo *"React"*, *"bases de dados"* ou *"jogos"*).
2. Escolhe a duração (3, 7, 14 ou 30 dias) e o nível (iniciante, intermédio ou avançado).
3. A aplicação desenha, de imediato, um plano de estudos completo:
   - dividido por dias, com objetivos claros em cada etapa;
   - com tópicos explicativos escritos para cada dia;
   - com um mini-quiz no fim de cada dia para consolidar os conhecimentos.
4. O progresso fica guardado, e todos os planos criados ficam reunidos numa página própria.

O motor de geração é próprio da aplicação: combina uma base de conhecimento curricular com
regras de estruturação do percurso, e não depende de serviços externos.

## Funcionalidades

- Criação de um plano de estudos a partir de um tema escrito pelo utilizador.
- Plano dividido por dias, com objetivos claros em cada etapa.
- Tópicos explicativos por dia, apresentados em painéis que abrem e fecham.
- **Quizzes completos no fim de cada dia**, com correção imediata, dica opcional e explicação da resposta.
- **Seis tipos de pergunta**: escolha única, escolha múltipla, verdadeiro/falso, ordenação,
  preenchimento e previsão de código.
- **Progressão de dificuldade**: perguntas de base nos primeiros dias e avançadas nos últimos,
  sem repetição dentro do mesmo plano.
- **Pontuação do dia** (certas/total) com orientação de estudo no fim de cada quiz.
- Marcação de dias concluídos e anel de progresso guardado na base de dados.
- Página **Meus Planos** com todos os planos criados, estatísticas, procura e filtro por nível.
- Duração configurável: 3, 7, 14 ou 30 dias.
- Nível configurável: iniciante, intermédio ou avançado.
- Interface editorial escura em vermelho, preto e dourado, com tipografia Fraunces e Inter.
- Ecrã de geração com passos animados, favicon próprio e suporte a movimento reduzido.
- Layout responsivo, para computador, tablet e telemóvel.

## Áreas curriculares

A aplicação inclui **30 áreas curriculares**, cada uma com tópicos explicativos e um banco de
perguntas técnicas próprio. Cobrem as áreas de preferência do projeto e muitas outras, para que
uma grande variedade de temas seja reconhecida automaticamente.

**Programação e desenvolvimento**
- React · JavaScript · TypeScript · HTML e CSS
- Node.js · SQL e Bases de Dados
- Desenvolvimento Full-Stack
- Programação Mobile
- Python · Algoritmos e Estruturas de Dados · C e C++ · Java · C# e .NET

**Web, design e conteúdos**
- Web Design e Experiência de Utilizador
- Gestão de Conteúdos
- Marketing Digital

**Segurança e infraestrutura**
- Segurança na Web e Cibersegurança
- Git e Controlo de Versões
- Linux e Linha de Comandos
- Redes de Computadores
- DevOps, Cloud e Contentores

**Jogos e gráficos**
- Desenvolvimento de Jogos
- Design de Jogos
- Gráficos por Computador

**Temas avançados e transversais**
- Ciência de Dados e Análise
- Hardware e Sistemas Embarcados
- Metodologias Ágeis e Gestão de Projetos
- Blockchain e Tecnologias Descentralizadas
- Testes de Software e Qualidade
- Arquitetura de Software

Qualquer outro tema escrito pelo utilizador recebe igualmente um plano estruturado, com quizzes
de cultura técnica exigentes, em vez de perguntas genéricas.

## Sistema de quizzes

O sistema de quizzes é o elemento central de consolidação de conhecimentos. No fim de cada dia o
utilizador responde a um conjunto de perguntas sobre os tópicos estudados.

**Banco de perguntas:** mais de **460 perguntas técnicas** distribuídas pelas 30 áreas.

| Tipo de pergunta | Descrição |
|------------------|-----------|
| Escolha única | Uma só resposta correta entre várias opções |
| Escolha múltipla | Várias respostas corretas, avaliadas como conjunto |
| Verdadeiro/Falso | Afirmação a classificar como verdadeira ou falsa |
| Ordenação | Colocar passos ou elementos pela ordem correta |
| Preenchimento | Completar uma frase com o termo em falta |
| Previsão de código | Ler um excerto de código e prever o resultado |

**Progressão e personalização:**
- as perguntas são ordenadas por dificuldade (base → intermédia → avançada);
- o número de perguntas cresce ao longo do plano (4 → 5 → 6 por dia);
- não há repetição de perguntas dentro do mesmo plano;
- a seleção é determinística, pelo que o mesmo plano devolve sempre o mesmo conjunto de perguntas.

**Apoio ao estudo:**
- cada pergunta tem uma **dica** opcional, que o utilizador pode pedir antes de responder;
- depois de responder, é apresentada a **explicação** da resposta correta;
- no fim do quiz, o utilizador vê a **pontuação do dia** (certas/total) e uma orientação de estudo.

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial com o formulário de criação do plano |
| `/planos` | **Meus Planos**: todos os planos criados, com estatísticas, procura e filtro por nível |
| `/plano/:id` | Plano de estudos, com percurso, tópicos e quizzes |

## API

O backend expõe uma API REST consumida pelo frontend.

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/health` | Estado do serviço |
| GET | `/api/subjects` | Lista das áreas curriculares disponíveis |
| POST | `/api/plans` | Cria um plano a partir de `{ topic, days, level }` |
| GET | `/api/plans` | Lista os planos mais recentes |
| GET | `/api/plans/:id` | Devolve um plano completo |
| POST | `/api/plans/:id/progress` | Guarda o progresso em `{ progress: [1, 2] }` |
| DELETE | `/api/plans/:id` | Apaga um plano |

## Arquitetura

A aplicação segue uma separação clara entre frontend e backend.

- **Frontend**: React 18 com React Router, compilado com Vite. Consome a API e apresenta o plano.
- **Backend**: Node.js com Express, responsável pela API e pela entrega dos ficheiros do frontend.
- **Base de dados**: Supabase (PostgreSQL), através do cliente oficial `@supabase/supabase-js`.
- **Geração de planos**: motor próprio, em `server/planos`, que combina uma base de conhecimento
  curricular com regras de estruturação do percurso e de seleção das perguntas.

### Fluxo de uma geração

```
Utilizador escreve o tema
        │
        ▼
Frontend (React)  ──POST /api/plans──▶  Backend (Express)
                                              │
                                              ▼
                              Motor de geração (server/planos)
                              ├─ identifica a área curricular
                              ├─ estrutura os dias e os tópicos
                              └─ seleciona as perguntas do quiz
                                              │
                                              ▼
                              Guarda na base de dados (Supabase)
                                              │
        ◀──────── plano completo (JSON) ──────┘
```

## Estrutura de pastas

```
trilha/
├── index.html
├── package.json
├── vite.config.js
├── ecosystem.config.cjs
├── .env.example              exemplo das variáveis do Supabase
├── supabase/
│   └── schema.sql            script de criação da tabela
├── server/
│   ├── index.js              servidor Express e API
│   ├── env.js                carregamento das variáveis de ambiente
│   ├── db.js                 ligação ao Supabase (ou SQLite local)
│   ├── repo.js               operações de dados
│   └── planos/
│       ├── index.js          motor de geração de planos e dos quizzes
│       ├── subjects/         áreas curriculares (tópicos explicativos)
│       │   ├── frontend.js   React, JavaScript, TypeScript, HTML e CSS
│       │   ├── backend.js    Node.js, SQL e Bases de Dados
│       │   ├── mobile.js     Mobile, Web Design, Gestão de Conteúdos
│       │   ├── security.js   Segurança, Marketing, Full-Stack
│       │   ├── games.js      Jogos, Design de Jogos, Gráficos
│       │   ├── langs.js      Python, Algoritmos, C e C++, Java, C#
│       │   ├── infra.js      Git, Linux, Redes, DevOps
│       │   └── more.js       Dados, Hardware, Ágil, Blockchain, Testes, Arquitetura
│       └── banco/            bancos de perguntas (30 ficheiros + índice)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── api.js
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── DayPanel.jsx      tópicos e sistema de quizzes
    │   ├── Toast.jsx
    │   └── Icons.jsx
    └── pages/
        ├── Landing.jsx
        ├── Loading.jsx
        ├── Plan.jsx
        └── MyPlans.jsx
```

## Base de dados

Tabela `plans`, criada pelo script `supabase/schema.sql`:

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | text | Identificador do plano (chave primária) |
| topic | text | Tema escrito pelo utilizador |
| level | text | Nível escolhido |
| total_days | integer | Número de dias |
| title | text | Título do plano |
| summary | text | Resumo do percurso |
| content | jsonb | Dias do plano |
| progress | jsonb | Dias concluídos |
| matched | text | Área curricular associada |
| created_at | timestamptz | Data de criação |

### Configurar o Supabase

1. Criar um projeto em https://supabase.com.
2. Abrir o **SQL Editor** e executar o conteúdo de `supabase/schema.sql`.
3. Em **Project Settings → API**, copiar o URL do projeto e a chave `service_role`.
4. Copiar `.env.example` para `.env` e preencher:

```
SUPABASE_URL=https://o-teu-projeto.supabase.co
SUPABASE_SERVICE_KEY=a-tua-chave-service-role
PORT=3000
```

O ficheiro `.env` nunca deve ser enviado para o repositório.

Sem credenciais configuradas, a aplicação arranca em modo local com SQLite, para permitir
desenvolvimento e testes imediatos. Assim que o `.env` existir, passa a usar o Supabase
automaticamente.

## Como usar

1. Escreve na página inicial o que queres aprender, ou escolhe uma das sugestões.
2. Escolhe a duração e o nível.
3. Clica em **Gerar o meu plano de estudos**.
4. Navega pelos dias no menu lateral, lê os tópicos e responde aos quizzes.
5. Em cada pergunta podes pedir uma **dica** antes de responder; depois de responder vês a explicação.
6. No fim do quiz do dia vês a **pontuação** (certas/total) e uma orientação de estudo.
7. Marca os dias como concluídos para acompanhar o progresso.
8. Consulta todos os planos criados na página **Meus Planos**, com estatísticas e procura.

## Instalação e execução

Requisitos: Node.js 18 ou superior.

```bash
npm install
npm run build
npm start
```

A aplicação fica disponível em http://localhost:3000.

Para desenvolvimento com recarregamento automático do frontend:

```bash
npm run dev
```

### Base de dados

A aplicação suporta dois modos:

- **Local (por defeito)**: usa SQLite e guarda os dados no ficheiro `data/trilha.db`. Não requer
  qualquer configuração e funciona logo após a instalação.
- **Supabase**: se existir um ficheiro `.env` com as credenciais, passa a usar o Supabase
  automaticamente. Ver a secção *Configurar o Supabase* acima.

## Tecnologias

| Camada | Tecnologias |
|--------|-------------|
| Frontend | React 18, React Router, Vite |
| Backend | Node.js, Express |
| Base de dados | Supabase (PostgreSQL), com alternativa local SQLite |
| Estilo | CSS próprio, tipografia Fraunces e Inter |

---

*Trilha · Projeto Integrado 3*
