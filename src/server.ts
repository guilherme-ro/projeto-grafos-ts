import express, { Application, Request, Response } from 'express';
import cors from 'cors'; // para conexão com o front-end via fetch
import graphRoutes from './routes/graphRoutes';

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // para conexão com o front-end via fetch

// Middleware nativo do Express para interpretar JSON no corpo das requisições (req.body)
app.use(express.json());

// Rota de Health Check (verificação se a API está online)
app.get('/', (req: Request, res: Response) => {
  res.json({
    status: 'Online',
    description: 'API de estudo de Grafos com Node.js, Express e TypeScript',
    endpoints: {
      viewGraph: 'GET /api/graph',
      addVertex: 'POST /api/graph/vertices',
      removeVertex: 'DELETE /api/graph/vertices/:vertex',
      addEdge: 'POST /api/graph/edges',
      shortestPath: 'GET /api/graph/shortest-path?from=X&to=Y',
    },
  });
});

// Registra as rotas do grafo sob o prefixo /api/graph
app.use('/api/graph', graphRoutes);

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});