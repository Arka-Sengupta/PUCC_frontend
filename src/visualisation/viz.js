import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

const stateData = {
  "Andhra Pradesh": {
    applied: 12450,
    approved: 11890,
  },
  "Arunachal Pradesh": {
    applied: 2450,
    approved: 2210,
  },
  Assam: {
    applied: 8650,
    approved: 8015,
  },
  Bihar: {
    applied: 15400,
    approved: 14220,
  },
  Chhattisgarh: {
    applied: 7450,
    approved: 6980,
  },
  Goa: {
    applied: 1850,
    approved: 1710,
  },
  Gujarat: {
    applied: 13250,
    approved: 12680,
  },
  Haryana: {
    applied: 9250,
    approved: 8740,
  },
  "Himachal Pradesh": {
    applied: 3650,
    approved: 3415,
  },
  Jharkhand: {
    applied: 8450,
    approved: 7920,
  },
  Karnataka: {
    applied: 14600,
    approved: 13880,
  },
  Kerala: {
    applied: 9150,
    approved: 8820,
  },
  "Madhya Pradesh": {
    applied: 16450,
    approved: 15230,
  },
  Maharashtra: {
    applied: 21400,
    approved: 20380,
  },
  Manipur: {
    applied: 2150,
    approved: 1980,
  },
  Meghalaya: {
    applied: 1950,
    approved: 1795,
  },
  Mizoram: {
    applied: 1450,
    approved: 1330,
  },
  Nagaland: {
    applied: 1650,
    approved: 1490,
  },
  Odisha: {
    applied: 11250,
    approved: 10540,
  },
  Punjab: {
    applied: 8350,
    approved: 7890,
  },
  Rajasthan: {
    applied: 17100,
    approved: 16220,
  },
  Sikkim: {
    applied: 950,
    approved: 880,
  },
  "Tamil Nadu": {
    applied: 18400,
    approved: 17680,
  },
  Telangana: {
    applied: 12150,
    approved: 11540,
  },
  Tripura: {
    applied: 1750,
    approved: 1615,
  },
  "Uttar Pradesh": {
    applied: 28400,
    approved: 26680,
  },
  Uttarakhand: {
    applied: 4450,
    approved: 4190,
  },
  "West Bengal": {
    applied: 16300,
    approved: 15450,
  },

  // Union Territories

  Andaman: {
    applied: 650,
    approved: 590,
  },
  Chandigarh: {
    applied: 1150,
    approved: 1085,
  },
  "Dadra and Nagar Haveli and Daman and Diu": {
    applied: 950,
    approved: 870,
  },
  Delhi: {
    applied: 10450,
    approved: 9860,
  },
  Jammu: {
    applied: 4250,
    approved: 3910,
  },
  Ladakh: {
    applied: 750,
    approved: 690,
  },
  Lakshadweep: {
    applied: 350,
    approved: 310,
  },
  Puducherry: {
    applied: 1250,
    approved: 1170,
  },
};

export default function IndiaMap() {
  const svgRef = useRef();

  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
    content: "",
  });

  useEffect(() => {
    const width = 1000;
    const height = 1000;

    const svg = d3.select(svgRef.current);

    svg.selectAll("*").remove();

    d3.json("/data/india.json").then((geoData) => {
      console.log(geoData.features[0]);

      const projection = d3
        .geoIdentity()
        .reflectY(true)
        .fitSize([width, height], geoData);

      const pathGenerator = d3.geoPath().projection(projection);

      svg
        .selectAll("path")
        .data(
          geoData.features.filter(
            (d) =>
              d.geometry &&
              d.geometry.coordinates &&
              d.geometry.coordinates.length
          )
        )
        .enter()
        .append("path")
        .attr("d", (d) => {
          try {
            return pathGenerator(d);
          } catch (e) {
            return null;
          }
        })
        .attr("fill", "#d6d6d6")
        .attr("stroke", "#ffffff")
        .attr("stroke-width", 1)
        .style("cursor", "pointer")

        .on("mousemove", function (event, d) {
          // CHANGE THIS PROPERTY NAME IF NEEDED
          const stateName =
            d.properties.STATE ||
            d.properties.NAME_1 ||
            d.properties.ST_NM ||
            d.properties.State_Name ||
            d.properties.name;

          const info = stateData[stateName];

          setTooltip({
            visible: true,
            x: event.clientX,
            y: event.clientY,
            content: `
${stateName}

Applied: ${info?.applied || "N/A"}
Approved: ${info?.approved || "N/A"}
            `,
          });

          d3.select(this).attr("fill", "#ff5722");
        })

        .on("mouseleave", function () {
          setTooltip({
            visible: false,
            x: 0,
            y: 0,
            content: "",
          });

          d3.select(this).attr("fill", "#d6d6d6");
        });
    });
  }, []);

  return (
    <div
      style={{
        width: "100%",
        textAlign: "center",
        position: "relative",
        fontFamily: "Arial",
      }}
    >
      <h2>India Political Map</h2>

      {tooltip.visible && (
        <div
          style={{
            position: "fixed",
            left: tooltip.x + 5,
            top: tooltip.y + 5,
            background: "#ffffff",
            padding: "10px 14px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            pointerEvents: "none",
            whiteSpace: "pre-line",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
            fontSize: "14px",
            zIndex: 1000,
            textAlign: "left",
          }}
        >
          {tooltip.content}
        </div>
      )}

      <svg
        ref={svgRef}
        width="1000"
        height="1000"
        style={{
          width: "100%",
          maxWidth: "1000px",
          height: "auto",
          border: "1px solid #ddd",
          borderRadius: "10px",
          background: "#f9f9f9",
        }}
      />
    </div>
  );
}