# 🌐 Rede Social & Sistema de Conexões com Grafos

Projeto full-stack desenvolvido para fins de estudo e prática de **Estruturas de Dados (Grafos)**, **TypeScript**, **Node.js + Express** e **Integração Front-end/Back-end**.

A aplicação simula uma rede social onde os usuários são representados como **vértices (nós)** e suas amizades/conexões como **arestas**, permitindo calcular graus de separação e o menor caminho entre duas pessoas utilizando o algoritmo **BFS (*Breadth-First Search* / Busca em Largura)**.

---

## 📋 Índice

1. [Arquitetura e Estrutura de Pastas](#-arquitetura-e-estrutura-de-pastas)
2. [Conceitos de Estrutura de Dados Aplicados](#-conceitos-de-estrutura-de-dados-aplicados)
3. [Como Instalar e Compilar o Back-end (API)](#-como-instalar-e-compilar-o-back-end-api)
4. [Como Executar o Front-end e Sincronizar com a API](#-como-executar-o-front-end-e-sincronizar-com-a-api)
5. [Documentação dos Endpoints da API REST](#-documentação-dos-endpoints-da-api-rest)

---

## 📁 Arquitetura e Estrutura de Pastas

O repositório é dividido em duas partes integradas: a **API REST** (responsável pela regra de negócios e manutenção do grafo em memória) e o **Cliente Web** (interface visual interativa que substitui ferramentas como Postman ou cURL).

```text
projeto-grafos-ts/
├── backend/ (ou raiz do projeto Node)
│   ├── src/
│   │   ├── structures/
│   │   │   └── Graph.ts             # Classe genérica Graph<T> (Lista de Adjacência + BFS)
│   │   ├── controllers/
│   │   │   └── GraphController.ts   # Manipulação das requisições e respostas HTTP
│   │   ├── routes/
│   │   │   └── graphRoutes.ts       # Definição das rotas /api/graph
│   │   └── server.ts                # Configuração do Express, CORS e porta do servidor
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    └── index.html                   # Interface interativa em SVG + Tailwind + TypeScript
```

---

## 🧠 Conceitos de Estrutura de Dados Aplicados

* **Lista de Adjacência (`Map<T, Set<T>>`):** Cada vértice armazena um conjunto (`Set`) com seus vizinhos diretos, garantindo operações rápidas de inserção/busca ($O(1)$ em média) e evitando conexões duplicadas.
* **Grafo Não-Direcionado:** Quando uma conexão é criada entre `Alice` e `Bob`, ambos passam a constar na lista de vizinhos um do outro.
* **Busca em Largura (BFS - `findShortestPath`):** Explora o grafo camada por camada utilizando uma fila (*FIFO*) para garantir o encontro do caminho com o menor número de conexões (graus de separação) entre dois usuários.

---

## ⚙️ Como Instalar e Compilar o Back-end (API)

### Pré-requisitos
* [Node.js](https://nodejs.org/) (v18 ou superior)
* Gerenciador de pacotes `npm`

### 1. Instalação das dependências
Navegue até a pasta do back-end e instale os pacotes necessários (incluindo o `cors` para permitir a comunicação com o front-end):

```bash
npm install
# Caso esteja configurando do zero:
npm install express cors
npm install -D typescript @types/node @types/express @types/cors ts-node-dev
```

### 2. Executar em modo de desenvolvimento
Utiliza o `ts-node-dev` para executar o TypeScript diretamente e reiniciar automaticamente a cada alteração salva:

```bash
npm run dev
```

### 3. Compilar TypeScript para JavaScript (Produção)
Para gerar os arquivos `.js` compilados na pasta `dist/` e rodar o projeto com Node puro:

```bash
# Compila os arquivos .ts segundo as regras do tsconfig.json
npm run build

# Executa o código JavaScript compilado
npm start
```

> **Nota sobre CORS:** Certifique-se de que o arquivo `src/server.ts` contenha `import cors from 'cors';` e `app.use(cors());` antes das rotas, permitindo que o navegador acesse a API sem bloqueios de origem cruzada.

---

## 🖥️ Como Executar o Front-end e Sincronizar com a API

O arquivo `index.html` contém uma interface gráfica construída com **HTML5, Tailwind CSS, SVG interativo e TypeScript** (transpilado em tempo real no navegador via Babel Standalone).

### Passo a passo para sincronizar os dois projetos:

1. **Inicie o servidor Back-end:**
   No terminal, execute `npm run dev`. Você verá a mensagem:
   ```text
   🚀 Servidor rodando em http://localhost:3000
   ```
2. **Abra o Front-end:**
   Abra o arquivo `index.html` no seu navegador (dando um duplo clique nele ou utilizando a extensão **Live Server** no VS Code).
3. **Verifique o indicador de sincronização:**
   * No cabeçalho superior da página, o selo mudará para **`Conectado ao Express`** (em verde) assim que a requisição inicial `GET http://localhost:3000/api/graph` for concluída com sucesso.
   * Caso o servidor Node.js esteja desligado, o front-end entrará automaticamente em **Modo Simulado (Offline)** para permitir testes visuais. Assim que você ligar o servidor, basta clicar no botão **`Sincronizar (GET)`** no topo da tela.

### Funcionalidades da Interface Visual
* **Adicionar Usuário (`POST /vertices`):** Cria um novo círculo azul escuro no grafo.
* **Criar Conexão (`POST /edges`):** Liga dois usuários com uma aresta em azul escuro.
* **Menor Caminho / BFS (`GET /shortest-path`):** Destaca visualmente o menor trajeto entre dois usuários e exibe os graus de separação.
* **Remover Usuário (`DELETE /vertices/:vertex`):** Remove o nó e limpa suas conexões automaticamente.
* **Organização Livre:** Clique e arraste qualquer vértice na tela para reorganizar o desenho da rede.

---

## 🔌 Documentação dos Endpoints da API REST

Base URL: `http://localhost:3000/api/graph`

| Método | Endpoint | Corpo / Parâmetros | Descrição |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | — | Retorna a lista de adjacência completa do grafo. |
| `POST` | `/vertices` | `{ "vertex": "Fernanda" }` | Adiciona um novo vértice (usuário) ao grafo. |
| `DELETE` | `/vertices/:vertex` | Param URL: `:vertex` | Remove um vértice e todas as suas arestas associadas. |
| `POST` | `/edges` | `{ "from": "Alice", "to": "Bob" }` | Cria uma conexão bidirecional entre dois vértices. |
| `GET` | `/shortest-path` | Query: `?from=Alice&to=Eduardo` | Retorna o menor caminho e os graus de separação via BFS. |

---

## 🚀 Próximos Passos (Ideias de Evolução)
* [ ] Persistir os dados do grafo em um banco de dados (ex: Neo4j, PostgreSQL ou arquivo JSON).
* [ ] Implementar pesos nas arestas (ex: nível de afinidade ou distância) e adicionar o **Algoritmo de Dijkstra**.
* [ ] Adicionar opção de grafo direcionado (sistema de "Seguir" unilateral).
