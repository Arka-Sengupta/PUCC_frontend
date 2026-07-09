import { useState } from "react";

import PieChartComponent from "../../components/charts/BarChartComponent.tsx";
import BarChartComponent from "../../components/charts/PieChartComponent.tsx";
import IndiaMap from "../common/IndiaMap.tsx";

import "../../assets/styles/chart.css";

const DashboardCharts = () => {

  const [selectedState, setSelectedState] =
    useState("india");

  const stateData = {
    wb: {
      pie1: [
        { name: "Cash", value: 500 },
        { name: "Online", value: 1500 },
      ],

      pie2: [
        { name: "2WN", value: 800 },
        { name: "3WN", value: 600 },
        { name: "Others", value: 900 },
      ],

      bar1: [
        { name: "BSIV", value: 800 },
        { name: "BSVI", value: 1200 },
        { name: "Other", value: 500 },
      ],

      bar2: [
        { name: "Petrol", value: 700 },
        { name: "Diesel", value: 300 },
        { name: "Others", value: 600 },
      ],
    },

    assam: {
      pie1: [
        { name: "Cash", value: 300 },
        { name: "Online", value: 700 },
      ],

      pie2: [
        { name: "2WN", value: 400 },
        { name: "3WN", value: 300 },
        { name: "Others", value: 500 },
      ],

      bar1: [
        { name: "BSIV", value: 400 },
        { name: "BSVI", value: 600 },
        { name: "Other", value: 300 },
      ],

      bar2: [
        { name: "Petrol", value: 300 },
        { name: "Diesel", value: 200 },
        { name: "Others", value: 400 },
      ],
    },

    odisha: {
      pie1: [
        { name: "Cash", value: 400 },
        { name: "Online", value: 900 },
      ],

      pie2: [
        { name: "2WN", value: 600 },
        { name: "3WN", value: 400 },
        { name: "Others", value: 700 },
      ],

      bar1: [
        { name: "BSIV", value: 500 },
        { name: "BSVI", value: 800 },
        { name: "Other", value: 400 },
      ],

      bar2: [
        { name: "Petrol", value: 400 },
        { name: "Diesel", value: 300 },
        { name: "Others", value: 500 },
      ],
    },
  };

  function aggregateData(
    states: typeof stateData,
    key: keyof (typeof stateData)["wb"]
  ) {
    const result: Record<string, number> = {};

    Object.values(states).forEach((state) => {
      state[key].forEach((item) => {
        result[item.name] =
          (result[item.name] || 0) + item.value;
      });
    });

    return Object.entries(result).map(
      ([name, value]) => ({
        name,
        value,
      })
    );
  }

  const data =
    selectedState === "india"
      ? {
          pie1: aggregateData(
            stateData,
            "pie1"
          ),

          pie2: aggregateData(
            stateData,
            "pie2"
          ),

          bar1: aggregateData(
            stateData,
            "bar1"
          ),

          bar2: aggregateData(
            stateData,
            "bar2"
          ),
        }
      : stateData[
          selectedState as keyof typeof stateData
        ];

  return (
    <div className="container mt-4">

      {/* DROPDOWN */}
      <div className="dropdown-container">

        <select
          value={selectedState}
          onChange={(e) =>
            setSelectedState(e.target.value)
          }
          className="custom-select"
        >
          <option value="india">
            India
          </option>

          <option value="wb">
            West Bengal
          </option>

          <option value="assam">
            Assam
          </option>

          <option value="odisha">
            Odisha
          </option>

        </select>

      </div>

      {/* ROW 1 */}
      <div className="row g-4">

        <div className="col-lg-6">

          <div className="chart-card">
            <IndiaMap/>
          </div>

        </div>

        <div className="col-lg-6">

          <BarChartComponent
            title="Vehicle Type"
            data={data.bar1}
          />

        </div>

      </div>

      {/* ROW 2 */}
      <div className="row g-4 mt-1">

        <div className="col-lg-6">

          <PieChartComponent
            title="Payment Mode"
            data={data.pie1}
          />

        </div>

        <div className="col-lg-6">

          <PieChartComponent
            title="Category"
            data={data.pie2}
          />

        </div>

      </div>

    </div>
  );
};

export default DashboardCharts;