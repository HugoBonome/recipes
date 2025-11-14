# API de Receitas

Este é o backend da aplicação de receitas desenvolvido em **Node.js** com **Express** e **Prisma ORM**, utilizando um banco de dados **PostgreSQL**.
O backend foi projetado à fim de atender aos requisitos da disciplina de Programação Backend do curso de Análise e Desenvolvimento de Sistemas pelo Instituto Federal de Santa Catarina. Foi desenvolvido em repositório privado criado pelo professor, o que explica o único commit com toda implementação.
  

## Autor
* Hugo Zacarioto Bonome


## Funcionalidades

A API permite:

* Listar todas as receitas disponíveis
* Consultar uma receita pelo ID
* Inserir uma nova receita
* Atualizar uma receita existente
* Importar um conjunto de receitas no banco de dados
* Persistência com PostgreSQL via Prisma ORM
* Estrutura em camadas com separação de responsabilidades (rotas, controllers e services)

---

## Requisitos

* Node.js 18+
* Docker (para o banco de dados PostgreSQL)

---

## Configuração e Execução do Projeto

### 1. Clonar o repositório

### 2. Criar o arquivo `.env`

Crie um arquivo `.env`na raiz do repositório com o seguinte conteúdo:

```env
PORT=3000
DATABASE="postgresql://docker:docker@localhost:5432/mydb?schema=public"
```

### 3. Subir o banco de dados com Docker

```bash
docker run --name api-receitas \
  -e POSTGRESQL_USERNAME=docker \
  -e POSTGRESQL_PASSWORD=docker \
  -e POSTGRESQL_DATABASE=mydb \
  -p 5432:5432 \
  bitnami/postgresql
```

### 4. Instalar as dependências

```bash
npm install
```

### 5. Criar as tabelas no banco de dados com Prisma

```bash
npx prisma migrate dev --name init
```

### 6. Importar receitas do dataset (opcional)

```bash
node importRecipes.js
```

### 7. Rodar o servidor de desenvolvimento

```bash
npm run dev
```

---

## Endpoints da API

### Listar todas as receitas

```http
GET /api/receitas
```

### Obter uma receita por ID

```http
GET /api/receitas/:id
```

### Adicionar nova receita

```http
POST /api/receitas/adicionar
Content-Type: application/json
Body: {
  "name": "Nova Receita",
  ...
}
```

### Atualizar uma receita existente

```http
PUT /api/receitas/:id
Content-Type: application/json
Body: {
  "name": "Receita Atualizada",
  ...
}
```

### Exemplo de JSON de receita
```json
{
  "name": "Bolo de Cenoura",
  "ingredients": [
    "3 cenouras médias",
    "4 ovos",
    "1 xícara de óleo",
    "2 xícaras de açúcar",
    "2 e 1/2 xícaras de farinha de trigo",
    "1 colher de sopa de fermento em pó"
  ],
  "instructions": [
    "Pré-aqueça o forno a 180°C.",
    "Bata no liquidificador as cenouras, os ovos e o óleo até obter uma mistura homogênea.",
    "Transfira para uma tigela e adicione o açúcar, a farinha e o fermento, misturando bem.",
    "Despeje a massa em uma forma untada e enfarinhada.",
    "Asse por cerca de 40 minutos ou até que um palito saia limpo ao ser inserido no centro.",
    "Deixe esfriar antes de servir."
  ],
  "prepTimeMinutes": 20,
  "cookTimeMinutes": 40,
  "servings": 10,
  "difficulty": "Fácil",
  "cuisine": "Brasileira",
  "caloriesPerServing": 250,
  "tags": [
    "Bolo",
    "Café da manhã"
  ],
  "userId": 1,
  "image": "https://cdn.dummyjson.com/recipe-images/bolo-cenoura.webp",
  "rating": 4.8,
  "reviewCount": 150,
  "mealType": [
    "Café da manhã"
  ]
}
```


