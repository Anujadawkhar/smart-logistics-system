function dijkstra(graph, start, end) {
  let distances = {};
  let visited = {};
  let prev = {};

  for (let node in graph) {
    distances[node] = Infinity;
  }

  distances[start] = 0;

  while (true) {
    let closest = null;

    for (let node in distances) {
      if (!visited[node] && (closest === null || distances[node] < distances[closest])) {
        closest = node;
      }
    }

    if (closest === null) break;
    if (closest === end) break;

    visited[closest] = true;

    for (let neighbor in graph[closest]) {
      let newDist = distances[closest] + graph[closest][neighbor];
      if (newDist < distances[neighbor]) {
        distances[neighbor] = newDist;
        prev[neighbor] = closest;
      }
    }
  }

  let path = [];
  let curr = end;

  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }

  return { distance: distances[end], path };
}

module.exports = dijkstra;