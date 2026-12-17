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

console.log("Étape 1 OK");