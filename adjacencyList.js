class Graph {
  constructor(isDirected = false) {
    this.adjList = {};
    this.isDirected = isDirected;
  }

  // Add a vertex
  addVertex(vertex) {
    if (!this.adjList[vertex]) {
      this.adjList[vertex] = [];
    }
  }

  // Add an edge
  addEdge(u, v) {
    this.addVertex(u);
    this.addVertex(v);

    this.adjList[u].push(v);

    // If undirected, add reverse edge
    if (!this.isDirected) {
      this.adjList[v].push(u);
    }
  }

  // Remove an edge
  removeEdge(u, v) {
    if (this.adjList[u]) {
      this.adjList[u] = this.adjList[u].filter(node => node !== v);
    }

    if (!this.isDirected && this.adjList[v]) {
      this.adjList[v] = this.adjList[v].filter(node => node !== u);
    }
  }

  // Check if edge exists
  hasEdge(u, v) {
    return this.adjList[u]?.includes(v) || false;
  }

  // Print graph
  printGraph() {
    for (let vertex in this.adjList) {
      console.log(vertex + " -> " + this.adjList[vertex].join(", "));
    }
  }

  // Depth-First Search (DFS)
  dfs(start) {
    const visited = new Set();

    const dfsRecursive = (vertex) => {
      if (!vertex || visited.has(vertex)) return;

      console.log(vertex);
      visited.add(vertex);

      for (let neighbor of this.adjList[vertex]) {
        dfsRecursive(neighbor);
      }
    };

    dfsRecursive(start);
  }

  // Breadth-First Search (BFS)
  bfs(start) {
    const visited = new Set();
    const queue = [start];

    visited.add(start);

    while (queue.length > 0) {
      const vertex = queue.shift();
      console.log(vertex);

      for (let neighbor of this.adjList[vertex]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
  }
}


// Create graph (false = undirected, true = directed)
const graph = new Graph(false);

// Add edges
graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "D");

// Print graph
console.log("Graph:");
graph.printGraph();

// Check edge
console.log("Has edge A-B:", graph.hasEdge("A", "B"));

// Remove edge
graph.removeEdge("A", "B");
console.log("After removing A-B:");
graph.printGraph();

// DFS Traversal
console.log("DFS starting from A:");
graph.dfs("A");

// BFS Traversal
console.log("BFS starting from A:");
graph.bfs("A");