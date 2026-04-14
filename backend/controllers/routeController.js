const graph = require("../utils/graph");
const dijkstra = require("../services/dijkstra");

exports.getShortestPath = (req, res) => {
  const { source, destination } = req.body;

  // validation
  if (!graph[source] || !graph[destination]) {
    return res.status(400).json({ error: "Invalid source or destination" });
  }

  const result = dijkstra(graph, source, destination);

  res.json(result);
};