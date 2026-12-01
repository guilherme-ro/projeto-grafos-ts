import { Request, Response } from 'express';
import { Graph } from '../structures/Graph';

// Instanciamos o grafo em memória usando strings (ex: nomes de usuários ou cidades)
const networkGraph = new Graph<string>();

// Populando com alguns dados iniciais para facilitar seus testes
networkGraph.addEdge('Alice', 'Bob');
networkGraph.addEdge('Bob', 'Carlos');
networkGraph.addEdge('Alice', 'Diana');
networkGraph.addEdge('Diana', 'Eduardo');
networkGraph.addEdge('Carlos', 'Eduardo');

export class GraphController {
  // Retorna toda a estrutura do grafo
  getGraph(req: Request, res: Response): void {
    res.status(200).json({
      message: 'Estrutura atual do grafo',
      data: networkGraph.toJSON(),
    });
  }

  // Adiciona um novo vértice (nó)
  addVertex(req: Request, res: Response): void {
    const { vertex } = req.body;

    if (!vertex || typeof vertex !== 'string') {
      res.status(400).json({ error: 'O campo "vertex" (string) é obrigatório.' });
      return;
    }

    const created = networkGraph.addVertex(vertex.trim());
    if (!created) {
      res.status(409).json({ error: `O vértice "${vertex}" já existe.` });
      return;
    }

    res.status(201).json({
      message: `Vértice "${vertex}" adicionado com sucesso.`,
      graph: networkGraph.toJSON(),
    });
  }

  // Cria uma conexão (aresta) entre dois vértices
  addEdge(req: Request, res: Response): void {
    const { from, to } = req.body;

    if (!from || !to || typeof from !== 'string' || typeof to !== 'string') {
      res.status(400).json({ error: 'Os campos "from" e "to" (strings) são obrigatórios.' });
      return;
    }

    if (from === to) {
      res.status(400).json({ error: 'Não é permitido conectar um vértice a ele mesmo.' });
      return;
    }

    networkGraph.addEdge(from.trim(), to.trim());
    res.status(201).json({
      message: `Conexão criada entre "${from}" e "${to}".`,
      graph: networkGraph.toJSON(),
    });
  }

  // Remove um vértice
  removeVertex(req: Request, res: Response): void {
    const { vertex } = req.params;
    const removed = networkGraph.removeVertex(vertex);

    if (!removed) {
      res.status(404).json({ error: `Vértice "${vertex}" não encontrado.` });
      return;
    }

    res.status(200).json({
      message: `Vértice "${vertex}" e suas conexões foram removidos.`,
      graph: networkGraph.toJSON(),
    });
  }

  // Encontra o menor caminho entre dois nós usando BFS
  getShortestPath(req: Request, res: Response): void {
    const { from, to } = req.query;

    if (!from || !to || typeof from !== 'string' || typeof to !== 'string') {
      res.status(400).json({ error: 'Informe os parâmetros de consulta "from" e "to".' });
      return;
    }

    const path = networkGraph.findShortestPath(from, to);

    if (!path) {
      res.status(404).json({
        message: `Não existe caminho conectado entre "${from}" e "${to}".`,
      });
      return;
    }

    res.status(200).json({
      from,
      to,
      degreesOfSeparation: path.length - 1,
      path,
    });
  }
}