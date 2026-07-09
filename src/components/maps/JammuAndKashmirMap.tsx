import { useEffect, useRef } from "react";
import * as d3 from "d3";
import StateGeoJson from "../../assets/geoJSONs/JammuAndKashmir.json";
import type { FeatureCollection, Geometry, Feature } from "geojson";
import "../../assets/styles/D3Styles.css";

const JammuAndKashmirMap = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  const dimensions = {
    width: 900,
    height: 600,
  };

  useEffect(() => {
    if (!svgRef.current) return;

    const geoData = StateGeoJson as FeatureCollection<Geometry>;
    const svg = d3.select(svgRef.current);

    svg.selectAll("*").remove();

    svg
      .attr("viewBox", `0 0 ${dimensions.width} ${dimensions.height}`)
      .attr("preserveAspectRatio", "xMidYMid meet")
      .style("width", "100%")
      .style("height", "100%")
      .style("min-height", "400px");

    const g = svg.append("g");

    const tooltip = d3
      .select("body")
      .append("div")
      .attr("class", "d3-tooltip");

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

        // Use District name or fallback to state/region name
        const distName = d.properties?.Dist_Name ?? d.properties?.dtname ?? d.properties?.district ?? d.properties?.name ?? d.properties?.State_Name ?? "Unknown Region";
        
        // Deterministic mock for PUC Centers based on district name
        let hash = 0;
        for (let i = 0; i < distName.length; i++) {
          hash = distName.charCodeAt(i) + ((hash << 5) - hash);
        }
        const pucCenters = Math.abs(hash % 450) + 12;

        tooltip
          .style("opacity", 1)
          .html(`
            <div class="d3-tooltip-header">${distName}</div>
            <div class="d3-tooltip-row">
              <span class="d3-tooltip-label">PUC Centers:</span>
              <span class="d3-tooltip-value">${pucCenters}</span>
            </div>
          `);
      })
      .on("mousemove", function (event) {
        tooltip
          .style("left", `${event.pageX + 15}px`)
          .style("top", `${event.pageY + 15}px`);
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

export default JammuAndKashmirMap;
