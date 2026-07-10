import { useEffect, useRef } from "react";
import * as d3 from "d3";
import IndiaGeoJson from "../../assets/geoJSONs/in.json";
import type { FeatureCollection, Geometry, Feature } from "geojson";
import "../../assets/styles/D3Styles.css";

interface StateData {
  PucCenters:number
}

// map exact geojson   state names to our dropdown keys
const stateNameToKey: Record<string, string> = {
  "Andhra Pradesh": "andhra_pradesh",
  "Arunachal Pradesh": "arunachal_pradesh",
  "Assam": "assam",
  "Bihar": "bihar",
  "Chhattisgarh": "chhattisgarh",
  "Goa": "goa",
  "Gujarat": "gujarat",
  "Haryana": "haryana",
  "Himachal Pradesh": "himachal_pradesh",
  "Jharkhand": "jharkhand",
  "Karnataka": "karnataka",
  "Kerala": "kerala",
  "Madhya Pradesh": "madhya_pradesh",
  "Maharashtra": "maharashtra",
  "Manipur": "manipur",
  "Meghalaya": "meghalaya",
  "Mizoram": "mizoram",
  "Nagaland": "nagaland",
  "Odisha": "odisha",
  "Punjab": "punjab",
  "Rajasthan": "rajasthan",
  "Sikkim": "sikkim",
  "Tamil Nadu": "tamil_nadu",
  "Telangana": "telangana",
  "Tripura": "tripura",
  "Uttar Pradesh": "uttar_pradesh",
  "Uttarakhand": "uttarakhand",
  "West Bengal": "wb",
  "Andaman and Nicobar": "andaman_nicobar",
  "Chandigarh": "chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu": "dadra_nagar_daman_diu",
  "Delhi": "delhi",
  "Jammu and Kashmir": "jammu_kashmir",
  "Ladakh": "ladakh",
  "Lakshadweep": "lakshadweep",
  "Puducherry": "puducherry"
};

const stateDetails: Record<string, StateData> = {
  "Andhra Pradesh": { "PucCenters": 2000 },
  "Arunachal Pradesh": { "PucCenters": 120 },
  "Assam": { "PucCenters": 850 },
  "Bihar": { "PucCenters": 1800 },
  "Chhattisgarh": { "PucCenters": 950 },
  "Goa": { "PucCenters": 250 },
  "Gujarat": { "PucCenters": 3200 },
  "Haryana": { "PucCenters": 1400 },
  "Himachal Pradesh": { "PucCenters": 450 },
  "Jharkhand": { "PucCenters": 1100 },
  "Karnataka": { "PucCenters": 2800 },
  "Kerala": { "PucCenters": 1900 },
  "Madhya Pradesh": { "PucCenters": 2500 },
  "Maharashtra": { "PucCenters": 4500 },
  "Manipur": { "PucCenters": 90 },
  "Meghalaya": { "PucCenters": 110 },
  "Mizoram": { "PucCenters": 70 },
  "Nagaland": { "PucCenters": 85 },
  "Odisha": { "PucCenters": 1300 },
  "Punjab": { "PucCenters": 1600 },
  "Rajasthan": { "PucCenters": 2900 },
  "Sikkim": { "PucCenters": 60 },
  "Tamil Nadu": { "PucCenters": 3500 },
  "Telangana": { "PucCenters": 2200 },
  "Tripura": { "PucCenters": 140 },
  "Uttar Pradesh": { "PucCenters": 5200 },
  "Uttarakhand": { "PucCenters": 550 },
  "West Bengal": { "PucCenters": 2700 },
  "Andaman and Nicobar": { "PucCenters": 45 },
  "Chandigarh": { "PucCenters": 180 },
  "Dadra and Nagar Haveli and Daman and Diu": { "PucCenters": 95 },
  "Delhi": { "PucCenters": 950 },
  "Jammu and Kashmir": { "PucCenters": 400 },
  "Ladakh": { "PucCenters": 35 },
  "Lakshadweep": { "PucCenters": 15 },
  "Puducherry": { "PucCenters": 110 }
};

interface IndiaMapProps {
  onStateClick?: (stateKey: string) => void;
}

const IndiaMap: React.FC<IndiaMapProps> = ({ onStateClick }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const dimensions = {
    width: 900,
    height: 600,
  };

  useEffect(() => {
    if (!svgRef.current) return;

    const geoData = IndiaGeoJson as FeatureCollection<Geometry>;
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
      .style("cursor", "pointer")
      .on("mouseover", function (event, d: any) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr("fill", "#f2b862");

        const stateName = d.properties?.name ?? "Unknown State";
        const details = stateDetails[stateName] || stateDetails["Default"];

        tooltip
          .style("opacity", 1)
          .html(`
            <div class="d3-tooltip-header">${stateName}</div>
            <div class="d3-tooltip-row">
              <span class="d3-tooltip-label">PUC Centers:</span>
              <span class="d3-tooltip-value">${details?.PucCenters ?? 0}</span>
            </div>
            <div class="d3-tooltip-row" style="font-size: 0.8rem; margin-top: 4px; color: #666;">
              <em>view details</em>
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
      })
      .on("click", function (event, d: any) {
        const stateName = d.properties?.name;
        if (stateName && onStateClick) {
          const stateKey = stateNameToKey[stateName];
          if (stateKey) {
            onStateClick(stateKey);
            tooltip.style("opacity", 0);
          }
        }
      });

    return () => {
      tooltip.remove();
    };
  }, [onStateClick]);

  return (
    <div className="w-100 h-100 d-flex justify-content-center align-items-center">
      <svg ref={svgRef} className="w-100 h-100"></svg>
    </div>
  );
};

export default IndiaMap;
