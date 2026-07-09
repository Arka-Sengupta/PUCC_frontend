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
      <div className="d-flex flex-row justify-content-center">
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

          <option value="andhra_pradesh">
            Andhra Pradesh
          </option>

          <option value="arunachal_pradesh">
            Arunachal Pradesh
          </option>

          <option value="assam">
            Assam
          </option>

          <option value="bihar">
            Bihar
          </option>

          <option value="chhattisgarh">
            Chhattisgarh
          </option>

          <option value="goa">
            Goa
          </option>

          <option value="gujarat">
            Gujarat
          </option>

          <option value="haryana">
            Haryana
          </option>

          <option value="himachal_pradesh">
            Himachal Pradesh
          </option>

          <option value="jharkhand">
            Jharkhand
          </option>

          <option value="karnataka">
            Karnataka
          </option>

          <option value="kerala">
            Kerala
          </option>

          <option value="madhya_pradesh">
            Madhya Pradesh
          </option>

          <option value="maharashtra">
            Maharashtra
          </option>

          <option value="manipur">
            Manipur
          </option>

          <option value="meghalaya">
            Meghalaya
          </option>

          <option value="mizoram">
            Mizoram
          </option>

          <option value="nagaland">
            Nagaland
          </option>

          <option value="odisha">
            Odisha
          </option>

          <option value="punjab">
            Punjab
          </option>

          <option value="rajasthan">
            Rajasthan
          </option>

          <option value="sikkim">
            Sikkim
          </option>

          <option value="tamil_nadu">
            Tamil Nadu
          </option>

          <option value="telangana">
            Telangana
          </option>

          <option value="tripura">
            Tripura
          </option>

          <option value="uttar_pradesh">
            Uttar Pradesh
          </option>

          <option value="uttarakhand">
            Uttarakhand
          </option>

          <option value="wb">
            West Bengal
          </option>

          <option value="andaman_nicobar">
            Andaman and Nicobar Islands
          </option>

          <option value="chandigarh">
            Chandigarh
          </option>

          <option value="dadra_nagar_daman_diu">
            Dadra and Nagar Haveli and Daman and Diu
          </option>

          <option value="delhi">
            Delhi
          </option>

          <option value="jammu_kashmir">
            Jammu and Kashmir
          </option>

          <option value="ladakh">
            Ladakh
          </option>

          <option value="lakshadweep">
            Lakshadweep
          </option>

          <option value="puducherry">
            Puducherry
          </option>

        </select>
      </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="custom-dashboard-grid mt-2">
    {/* LEFT COLUMN: Map Area */}
    <div className="map-area">
      <div className="chart-card w-100 h-100 d-flex flex-column">
        <h5 className="chart-title">Map Overview</h5>
        <div className="flex-grow-1 d-flex align-items-center justify-content-center overflow-hidden">
          <IndiaMap />
        </div>
      </div>
    </div>

    {/* RIGHT COLUMN: Stacked Charts */}
    <div className="chart-1-area">
      <BarChartComponent
        title="Vehicle Type"
        data={data.bar1}
      />
    </div>

    <div className="chart-2-area">
      <PieChartComponent
        title="Payment Mode"
        data={data.pie1}
      />
    </div>

    <div className="chart-3-area">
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