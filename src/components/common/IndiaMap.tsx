import { useEffect, useRef } from "react";
import * as d3 from "d3";
import IndiaGeoJson from "../../assets/geoJSONs/in.json";
import type { FeatureCollection, Geometry, Feature } from "geojson";

const IndiaMap = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  // These become the "internal coordinate system" dimensions, 
  // not the literal pixel dimensions on the screen.
  const dimensions = {
    width: 900,
    height: 600,
  };

  useEffect(() => {
    if (!svgRef.current) return;

    const geoData = IndiaGeoJson as FeatureCollection<Geometry>;
    const svg = d3.select(svgRef.current);

    svg.selectAll("*").remove();

    // 1. Make the SVG responsive using viewBox
    svg
      .attr("viewBox", `0 0 ${dimensions.width} ${dimensions.height}`)
      .attr("preserveAspectRatio", "xMidYMid meet")
      .style("width", "100%")
      .style("height", "100%") // Changed from auto to 100% to fill tall cards
      .style("min-height", "400px"); // Ensure it doesn't get too small

    const g = svg.append("g");

    const tooltip = d3
      .select("body")
      .append("div")
      .style("position", "absolute")
      .style("background", "white")
      .style("padding", "8px")
      .style("border", "1px solid black")
      .style("border-radius", "5px")
      .style("pointer-events", "none")
      .style("opacity", 0);

    const projection = d3
      .geoMercator()
      .fitSize([dimensions.width, dimensions.height], geoData);

    const path = d3.geoPath().projection(projection);

    g.selectAll<SVGPathElement, Feature<Geometry>>("path")
      .data(geoData.features)
      .enter()
      .append("path")
      .attr("d", (d) => path(d) ?? "")
      .attr("fill", "#F5F5DC")
      .attr("stroke", "#000000")
      .attr("stroke-width", 0.5)
      .on("mouseover", function (event, d: any) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr("fill", "#f2b862");

        tooltip
          .style("opacity", 1)
          .html(d.properties?.name ?? "Unknown");
      })
      .on("mousemove", function (event) {
        tooltip
          .style("left", `${event.pageX + 10}px`)
          .style("top", `${event.pageY + 10}px`);
      })
      .on("mouseout", function () {
        d3.select(this)
          .transition()
          .duration(150)
          .attr("fill", "#F5F5DC");

        tooltip.style("opacity", 0);
      });

    return () => {
      tooltip.remove();
    };
  }, []);

  return (
    <div className="w-100 h-100 d-flex justify-content-center align-items-center">
      <svg ref={svgRef} className="w-100 h-100"></svg>
    </div>
  );
};

export default IndiaMap;