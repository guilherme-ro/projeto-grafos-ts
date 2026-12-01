/**
 * Implementação de um Grafo Não-Direcionado usando Lista de Adjacência.
 * Utilizamos Generics (<T>) para que o grafo possa armazenar qualquer tipo de dado (strings, números, etc.).
 */
export class Graph<T> {
  // Map armazena cada vértice como chave e um Set (conjunto sem duplicatas) com seus vizinhos.
  private adjacencyList: Map<T, Set<T>>;

  constructor() {
    this.adjacencyList = new Map<T, Set<T>>();
  }

  /**
   * Adiciona um novo vértice (nó) ao grafo.
   */
  addVertex(vertex: T): boolean {
    // Verifica se o vértice já existe para não sobrescrever suas conexões
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, new Set<T>());
      return true;
    }
    return false;
  }

  /**
   * Cria uma aresta (conexão) entre dois vértices.
   * Como o grafo é não-direcionado, a conexão vale nos dois sentidos (A <-> B).
   */
  addEdge(vertex1: T, vertex2: T): boolean {
    // Garante que ambos os vértices existam antes de conectá-los
    if (!this.adjacencyList.has(vertex1)) this.addVertex(vertex1);
    if (!this.adjacencyList.has(vertex2)) this.addVertex(vertex2);

    // Adiciona vertex2 na lista de vizinhos de vertex1 e vice-versa
    this.adjacencyList.get(vertex1)?.add(vertex2);
    this.adjacencyList.get(vertex2)?.add(vertex1);
    return true;
  }

  /**
   * Remove a conexão entre dois vértices.
   */
  removeEdge(vertex1: T, vertex2: T): boolean {
    if (this.adjacencyList.has(vertex1) && this.adjacencyList.has(vertex2)) {
      this.adjacencyList.get(vertex1)?.delete(vertex2);
      this.adjacencyList.get(vertex2)?.delete(vertex1);
      return true;
    }
    return false;
  }

  /**
   * Remove um vértice e todas as arestas conectadas a ele.
   */
  removeVertex(vertex: T): boolean {
    if (!this.adjacencyList.has(vertex)) return false;

    // Antes de deletar o vértice, precisamos removê-lo da lista de vizinhos de todos os outros
    const neighbors = this.adjacencyList.get(vertex);
    if (neighbors) {
      for (const neighbor of neighbors) {
        this.adjacencyList.get(neighbor)?.delete(vertex);
      }
    }

    // Remove o vértice definitivamente
    this.adjacencyList.delete(vertex);
    return true;
  }

  /**
   * Retorna os vizinhos diretos de um vértice.
   */
  getNeighbors(vertex: T): T[] | null {
    const neighbors = this.adjacencyList.get(vertex);
    return neighbors ? Array.from(neighbors) : null;
  }

  /**
   * Algoritmo BFS (Breadth-First Search / Busca em Largura)
   * Encontra o menor caminho (menor número de conexões) entre dois vértices.
   */
  findShortestPath(start: T, target: T): T[] | null {
    if (!this.adjacencyList.has(start) || !this.adjacencyList.has(target)) {
      return null;
    }

    // Fila para explorar os nós camada por camada (FIFO - First In, First Out)
    const queue: T[] = [start];
    // Conjunto para evitar visitar o mesmo nó duas vezes (evita loops infinitos)
    const visited = new Set<T>([start]);
    // Mapa para reconstruir o caminho de trás para frente: chave = nó atual, valor = quem levou até ele
    const predecessors = new Map<T, T | null>();
    predecessors.set(start, null);

    while (queue.length > 0) {
      // Remove o primeiro elemento da fila
      const current = queue.shift()!;

      // Se chegamos ao destino, reconstruímos o caminho
      if (current === target) {
        const path: T[] = [];
        let step: T | null = target;

        while (step !== null) {
          path.unshift(step); // Insere no início do array para manter a ordem start -> target
          step = predecessors.get(step) ?? null;
        }
        return path;
      }

      // Explora todos os vizinhos do nó atual
      const neighbors = this.adjacencyList.get(current) || new Set<T>();
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          predecessors.set(neighbor, current);
          queue.push(neighbor);
        }
      }
    }

    // Retorna null se não houver caminho possível entre os dois vértices
    return null;
  }

  /**
   * Serializa o grafo para um objeto JSON legível para resposta da API.
   */
  toJSON(): Record<string, T[]> {
    const result: Record<string, T[]> = {};
    this.adjacencyList.forEach((neighbors, vertex) => {
      result[String(vertex)] = Array.from(neighbors);
    });
    return result;
  }
}