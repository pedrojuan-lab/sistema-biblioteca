# Sistema de Biblioteca

Aplicação em Node.js para gerenciamento de livros de uma biblioteca. Os dados são armazenados em um arquivo JSON e podem ser manipulados por meio de uma interface de terminal ou pela API REST.

## Funcionalidades

- cadastrar livros;
- listar todos os livros;
- buscar livros por ID;
- atualizar informações dos livros;
- excluir livros;
- registrar requisições;
- tratar erros;
- identificar rotas inexistentes;
- interagir com o sistema pelo terminal.

## Estrutura

```text
.
├── src/
│   ├── controllers/
│   │   └── livrosControllers.js
│   ├── data/
│   │   └── livros.json
│   ├── middlewares/
│   │   ├── error.js
│   │   ├── log.js
│   │   └── notfound.js
│   ├── routes/
│   │   ├── livrosRoutes.js
│   │   └── mainRoutes.js
│   ├── terminal/
│   │   └── menu.js
│   └── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Organização do código

### src/controllers

Contém os controllers responsáveis pelas operações relacionadas aos livros:

- `livrosControllers.js` controla as operações de cadastro, consulta, atualização e exclusão dos livros.

### src/data

Contém o armazenamento dos dados:

- `livros.json` armazena as informações dos livros cadastrados no sistema.

### src/middlewares

Contém os middlewares utilizados no processamento das requisições:

- `error.js` realiza o tratamento de erros;
- `log.js` registra informações sobre as requisições;
- `notfound.js` identifica rotas inexistentes e retorna uma resposta HTTP 404.

### src/routes

Contém os routers do Express:

- `livrosRoutes.js` define as rotas relacionadas às operações dos livros;
- `mainRoutes.js` reúne e organiza as rotas principais da API.

### src/terminal

Contém os recursos utilizados pela interface de linha de comando:

- `menu.js` controla o menu de interação pelo terminal.

## Arquivos principais

- `server.js` configura a aplicação Express, registra os middlewares e as rotas e inicia o servidor HTTP;
- `package.json` contém as dependências e os scripts de execução do projeto.

## API REST

A API permite realizar operações de gerenciamento dos livros por meio de requisições HTTP.

### Livros

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/livros` | Lista todos os livros |
| GET | `/livros/:id` | Busca um livro pelo ID |
| POST | `/livros` | Cadastra um novo livro |
| PUT | `/livros/:id` | Atualiza um livro |
| DELETE | `/livros/:id` | Remove um livro |

## CRUD

- **Create:** cadastro de novos livros;
- **Read:** consulta e listagem dos livros;
- **Update:** atualização das informações dos livros;
- **Delete:** exclusão de livros cadastrados.

## Middlewares

O projeto utiliza middlewares para:

- registrar requisições;
- tratar erros;
- identificar rotas inexistentes.

## Persistência

Os dados dos livros são armazenados no arquivo `src/data/livros.json`, permitindo manter as informações organizadas em formato JSON.

## Respostas HTTP

- `200`: operação realizada com sucesso;
- `201`: recurso criado com sucesso;
- `400`: dados enviados inválidos;
- `404`: recurso ou rota não encontrado;
- `500`: erro interno do servidor.

## Instalação

```bash
npm install
```

## Execução

Interface de linha de comando:

```bash
npm run terminal
```

API REST:

```bash
npm run start
```

A API fica disponível em:

```text
http://localhost:3000
```
