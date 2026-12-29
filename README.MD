# RF

- [X] o usuario deve poder criar uma nova transação
- [X] o usuario deve poder obter um resumo da sua conta
- [X] o usuario deve poder listar todas transações que ja ocorreram
- [X] o usuario deve poder visualizar uma transação unica

# RN

- [X] a transação pode ser do tipo credito que somara no valor total, ou debito subtraira
- [X] deve ser possivel indentificarmos o usuario entre as requisicoes
- [X] o usuario so pode visualizar transacoes a qual ele criou

## Como rodar

```bash
npm install
cp .env.example .env
cp .env.test.example .env.test

npm run knex -- migrate:latest   # cria as tabelas
npm run dev                      # sobe a API em http://localhost:3333
npm test                         # roda os testes e2e
```

## Rotas

| Método | Rota                     | Descrição                          |
| ------ | ------------------------ | ---------------------------------- |
| POST   | `/transactions`          | Cria uma transação (credit/debit)  |
| GET    | `/transactions`          | Lista as transações da sessão      |
| GET    | `/transactions/summary`  | Soma o saldo da sessão             |
| GET    | `/transactions/:id`      | Detalha uma transação da sessão    |

Todas as rotas de leitura exigem o cookie `sessionId`, criado na primeira
requisição `POST /transactions`.
