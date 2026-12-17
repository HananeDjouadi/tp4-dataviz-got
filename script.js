// ===== Étape 1 : conteneur SVG =====
const margin = { top: 100, right: 30, bottom: 20, left: 100 },
      width = 960,
      height = 960;

const svg = d3.select("#visu-tp4")
  .append("svg")
  .attr("width", width)
  .attr("height", height)
  .append("g")
  .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

// ===== Étape 2 : chargement des données =====
d3.json("got_social_graph.json").then(function (graph) {

  console.log("Nb personnages :", graph.nodes.length);
  console.log("Nb liens :", graph.links.length);

  // Création de la matrice (107 x 107 cellules)
  const adjacencymatrix = createAdjacencyMatrix(graph.nodes, graph.links);
  console.log("Nb cellules :", adjacencymatrix.length);
  console.log("Exemple de cellule :", adjacencymatrix[0]);

  // ===== Étape 3 : échelle de couleur selon le poids =====
  const maxWeight = d3.max(adjacencymatrix, d => d.weight);
  console.log("Poids max :", maxWeight);

  const scale = d3.scaleQuantize()
    .domain([0, maxWeight])
    .range(d3.schemeBlues[9]);

  // ===== Étape 4 : dessin de la grille =====
  const matrixViz = svg.selectAll("rect")
    .data(adjacencymatrix)
    .join("rect")
    .attr("width", 5)
    .attr("height", 5)
    .attr("x", d => d.x * 6)
    .attr("y", d => d.y * 6)
    .style("stroke", "#ffffff")
    .style("stroke-width", "0.2px")
    .style("fill", d => scale(d.weight));

});