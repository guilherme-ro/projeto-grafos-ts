import { Router } from 'express';
import { GraphController } from '../controllers/GraphController';

const router = Router();
const graphController = new GraphController();

// GET /api/graph -> Visualiza o grafo completo
router.get('/', (req, res) => graphController.getGraph(req, res));

// POST /api/graph/vertices -> Adiciona um vértice
router.post('/vertices', (req, res) => graphController.addVertex(req, res));

// DELETE /api/graph/vertices/:vertex -> Remove um vértice
router.delete('/vertices/:vertex', (req, res) => graphController.removeVertex(req, res));

// POST /api/graph/edges -> Cria uma conexão entre dois vértices
router.post('/edges', (req, res) => graphController.addEdge(req, res));

// GET /api/graph/shortest-path?from=Alice&to=Eduardo -> Calcula o menor caminho
router.get('/shortest-path', (req, res) => graphController.getShortestPath(req, res));

export default router;