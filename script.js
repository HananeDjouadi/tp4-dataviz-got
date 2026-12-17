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
  const adjacencymatrix = createAdjacencyMatrix(graph.nodes, graph.links, undefined, true);
  console.log("Nb cellules :", adjacencymatrix.length);
  console.log("Exemple de cellule :", adjacencymatrix[0]);

  // ===== Étape 3 : échelle de couleur selon le poids =====
  const maxWeight = d3.max(adjacencymatrix, d => d.weight);
  console.log("Poids max :", maxWeight);

  const scale = d3.scaleQuantize()
    .domain([0, maxWeight])
    .range(d3.schemeBlues[9]);

  // ===== Étape 6 : zones et opacité =====
  const zoneScale = d3.scaleOrdinal(d3.schemeCategory10);

  const opacityScale = d3.scaleLinear()
    .domain([0, maxWeight])
    .range([0.2, 1]);

  // Zone de chaque personnage, au cas où zone_s / zone_t n'existeraient pas
  const zoneById = new Map(graph.nodes.map(n => [n.id, n.zone]));
  const zoneS = d => d.zone_s !== undefined ? d.zone_s : zoneById.get(d.x);
  const zoneT = d => d.zone_t !== undefined ? d.zone_t : zoneById.get(d.y);

  // ===== Étape 5 : échelle discrète scaleBand =====
  const positionsPersonnages = d3.range(graph.nodes.length);

  const echellexy = d3.scaleBand()
    .range([0, 800])
    .domain(positionsPersonnages)
    .paddingInner(0.1)
    .align(0)
    .round(true);

  // Grille (étape 4, mais positionnée avec echellexy)
  const matrixViz = svg.selectAll("rect")
    .data(adjacencymatrix)
    .join("rect")
    .attr("width", echellexy.bandwidth())
    .attr("height", echellexy.bandwidth())
    .attr("x", d => echellexy(d.x))
    .attr("y", d => echellexy(d.y))
    .style("stroke", "#ffffff")
    .style("stroke-width", "0.2px")
    .style("fill", d => zoneS(d) === zoneT(d) ? zoneScale(zoneS(d)) : "#999")
    .style("opacity", d => d.weight > 0 ? opacityScale(d.weight) : 0);

  // Étiquettes des lignes (à gauche)
  const rows = svg.append("g")
    .selectAll("text")
    .data(graph.nodes)
    .join("text")
    .attr("transform", d => `translate(0, ${echellexy(d.id)})`)
    .attr("x", -4)
    .attr("dy", echellexy.bandwidth())
    .attr("text-anchor", "end")
    .style("font-size", "6px")
    .text(d => d.character);

  // Étiquettes des colonnes (en haut, tournées à -90°)
  const columns = svg.append("g")
    .selectAll("text")
    .data(graph.nodes)
    .join("text")
    .attr("transform", d => `translate(${echellexy(d.id)}, 0) rotate(-90)`)
    .attr("x", 4)
    .attr("dy", echellexy.bandwidth())
    .attr("text-anchor", "start")
    .style("font-size", "6px")
    .text(d => d.character);

});