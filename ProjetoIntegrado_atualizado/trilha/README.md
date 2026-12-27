# Trilha — Gerador de Planos de Estudo

**Projeto Integrado 3**

## Perfil do estágio

Por ordem de preferência:

1. WebDesign
2. Programação Full-Stack
3. Marketing Digital

## Tecnologias estudadas de forma autónoma

- **React**
- **Node.js**

Plataforma de formação: **CodeAcademy**

A aprendizagem foi certificada com a conclusão dos cursos:

![Cursos concluídos: Learn React e Learn Node.js, 100%](docs/cursos.png)

- **Learn React** — 100%
- **Learn Node.js** — 100%

## Ideia do projeto

Aplicação web onde qualquer utilizador (estudante, autodidata ou curioso) pode entrar, escrever
o que quer aprender e ver a aplicação a desenhar, do zero e na hora, um plano de estudos
completo e estruturado, dividido por dias, acompanhado de tópicos explicativos e mini-quizzes
para testar os conhecimentos.

## Como funciona

1. O utilizador escreve o tema que quer aprender.
2. Escolhe a duração (3, 7, 14 ou 30 dias) e o nível (iniciante, intermédio ou avançado).
3. A aplicação gera de imediato o plano, dividido por dias, com tópicos explicativos.
4. No fim de cada dia há um mini-quiz para testar os conhecimentos.

## Funcionalidades

- Plano de estudos por dias, com objetivos e tópicos explicativos.
- Mini-quizzes com seis tipos de pergunta (escolha única, escolha múltipla, verdadeiro/falso,
  ordenação, preenchimento e previsão de código), com dica e explicação da resposta.
- Dificuldade progressiva e sem repetição de perguntas dentro do mesmo plano.
- Mais de 460 perguntas técnicas em 30 áreas (programação, bases de dados, jogos, redes,
  segurança, dados e muito mais).
- Pontuação do dia, progresso guardado e página **Meus Planos** com todos os planos criados.

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Formulário de criação do plano |
| `/planos` | Meus Planos |
| `/plano/:id` | Plano de estudos |

## Tecnologias

- **Frontend:** React
- **Backend:** Node.js (Express)
- **Armazenamento:** SQLite (ficheiro `data/trilha.db`)

## Instalação e execução

Requisitos: Node.js 18 ou superior.

```bash
npm install
npm run build
npm start
```

A aplicação fica disponível em http://localhost:3000.
