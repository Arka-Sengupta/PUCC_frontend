import { useState } from "react";

import PieChartComponent from "../../components/charts/PieChartComponent.tsx";
import BarChartComponent from "../../components/charts/BarChartComponent.tsx";
import IndiaMap from "../maps/IndiaMap.tsx";
import AndamanMap from "../maps/AndamanMap.tsx";
import AndhraPradeshMap from "../maps/AndhraPradeshMap.tsx";
import ArunachalMap from "../maps/ArunachalMap.tsx";
import AssamMap from "../maps/AssamMap.tsx";
import BiharMap from "../maps/BiharMap.tsx";
import ChandigarhMap from "../maps/ChandigarhMap.tsx";
import ChhattisgarhMap from "../maps/ChhattisgarhMap.tsx";
import DadraMap from "../maps/DadraMap.tsx";
import DelhiMap from "../maps/DelhiMap.tsx";
import GoaMap from "../maps/GoaMap.tsx";
import GujratMap from "../maps/GujratMap.tsx";
import HaryanaMap from "../maps/HaryanaMap.tsx";
import HimanchalMap from "../maps/HimanchalMap.tsx";
import JammuAndKashmirMap from "../maps/JammuAndKashmirMap.tsx";
import JharkhandMap from "../maps/JharkhandMap.tsx";
import KarnatakaMap from "../maps/KarnatakaMap.tsx";
import KeralaMap from "../maps/KeralaMap.tsx";
import LakshadweepMap from "../maps/LakshadweepMap.tsx";
import MadhyaPradeshMap from "../maps/MadhyaPradeshMap.tsx";
import MaharashtraMap from "../maps/MaharashtraMap.tsx";
import ManipurMap from "../maps/ManipurMap.tsx";
import MeghalayaMap from "../maps/MeghalayaMap.tsx";
import MizoramMap from "../maps/MizoramMap.tsx";
import NagalandMap from "../maps/NagalandMap.tsx";
import OrissaMap from "../maps/OrissaMap.tsx";
import PuducherryMap from "../maps/PuducherryMap.tsx";
import PunjabMap from "../maps/PunjabMap.tsx";
import RajasthanMap from "../maps/RajasthanMap.tsx";
import SikkimMap from "../maps/SikkimMap.tsx";
import TamilNaduMap from "../maps/TamilNaduMap.tsx";
import TelanganaMap from "../maps/TelanganaMap.tsx";
import TripuraMap from "../maps/TripuraMap.tsx";
import UttarPradeshMap from "../maps/UttarPradeshMap.tsx";
import UttarakhandMap from "../maps/UttarakhandMap.tsx";
import WestBengalMap from "../maps/WestBengalMap.tsx";

import "../../assets/styles/chart.css";

const MapComponents: Record<string, React.FC> = {
  "india": IndiaMap,
  "andhra_pradesh": AndhraPradeshMap,
  "arunachal_pradesh": ArunachalMap,
  "assam": AssamMap,
  "bihar": BiharMap,
  "chhattisgarh": ChhattisgarhMap,
  "goa": GoaMap,
  "gujarat": GujratMap,
  "haryana": HaryanaMap,
  "himachal_pradesh": HimanchalMap,
  "jharkhand": JharkhandMap,
  "karnataka": KarnatakaMap,
  "kerala": KeralaMap,
  "madhya_pradesh": MadhyaPradeshMap,
  "maharashtra": MaharashtraMap,
  "manipur": ManipurMap,
  "meghalaya": MeghalayaMap,
  "mizoram": MizoramMap,
  "nagaland": NagalandMap,
  "odisha": OrissaMap,
  "punjab": PunjabMap,
  "rajasthan": RajasthanMap,
  "sikkim": SikkimMap,
  "tamil_nadu": TamilNaduMap,
  "telangana": TelanganaMap,
  "tripura": TripuraMap,
  "uttar_pradesh": UttarPradeshMap,
  "uttarakhand": UttarakhandMap,
  "wb": WestBengalMap,
  "andaman_nicobar": AndamanMap,
  "chandigarh": ChandigarhMap,
  "dadra_nagar_daman_diu": DadraMap,
  "delhi": DelhiMap,
  "jammu_kashmir": JammuAndKashmirMap,
  "ladakh": JammuAndKashmirMap, 
  "lakshadweep": LakshadweepMap,
  "puducherry": PuducherryMap
};

const generateMockData = (stateKey: string) => {
  let hash = 0;
  for (let i = 0; i < stateKey.length; i++) {
    hash = stateKey.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h1 = Math.abs(hash % 100);
  const h2 = Math.abs((hash >> 2) % 100);
  return {
    pie1: [
      { name: "Cash", value: 300 + h1 * 5 },
      { name: "Online", value: 500 + h2 * 8 },
    ],
    pie2: [
      { name: "2WN", value: 400 + h1 * 3 },
      { name: "3WN", value: 300 + h2 * 2 },
      { name: "Others", value: 200 + h1 * 2 },
    ],
    bar1: [
      { name: "BSIV", value: 400 + h2 * 4 },
      { name: "BSVI", value: 600 + h1 * 6 },
      { name: "Other", value: 300 + (h1+h2) * 2 },
    ],
    bar2: [
      { name: "Petrol", value: 500 + h1 * 3 },
      { name: "Diesel", value: 300 + h2 * 3 },
      { name: "Others", value: 400 + h1 },
    ],
  };
};

const DashboardCharts = () => {
  const [selectedState, setSelectedState] = useState("india");

    const data = generateMockData(selectedState);
  const ActiveMap = MapComponents[selectedState] || IndiaMap;

  return (
    <div className="container mt-4">
      
      <div className="dropdown-container">
        <div className="d-flex flex-row justify-content-center">
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="custom-select"
          >
            <option value="india">India</option>
            <option value="andhra_pradesh">Andhra Pradesh</option>
            <option value="arunachal_pradesh">Arunachal Pradesh</option>
            <option value="assam">Assam</option>
            <option value="bihar">Bihar</option>
            <option value="chhattisgarh">Chhattisgarh</option>
            <option value="goa">Goa</option>
            <option value="gujarat">Gujarat</option>
            <option value="haryana">Haryana</option>
            <option value="himachal_pradesh">Himachal Pradesh</option>
            <option value="jharkhand">Jharkhand</option>
            <option value="karnataka">Karnataka</option>
            <option value="kerala">Kerala</option>
            <option value="madhya_pradesh">Madhya Pradesh</option>
            <option value="maharashtra">Maharashtra</option>
            <option value="manipur">Manipur</option>
            <option value="meghalaya">Meghalaya</option>
            <option value="mizoram">Mizoram</option>
            <option value="nagaland">Nagaland</option>
            <option value="odisha">Odisha</option>
            <option value="punjab">Punjab</option>
            <option value="rajasthan">Rajasthan</option>
            <option value="sikkim">Sikkim</option>
            <option value="tamil_nadu">Tamil Nadu</option>
            <option value="telangana">Telangana</option>
            <option value="tripura">Tripura</option>
            <option value="uttar_pradesh">Uttar Pradesh</option>
            <option value="uttarakhand">Uttarakhand</option>
            <option value="wb">West Bengal</option>
            <option value="andaman_nicobar">
              Andaman and Nicobar Islands
            </option>
            <option value="chandigarh">Chandigarh</option>
            <option value="dadra_nagar_daman_diu">
              Dadra and Nagar Haveli and Daman and Diu
            </option>
            <option value="delhi">Delhi</option>
            <option value="jammu_kashmir">Jammu and Kashmir</option>
            <option value="ladakh">Ladakh</option>
            <option value="lakshadweep">Lakshadweep</option>
            <option value="puducherry">Puducherry</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <div className="row g-4">
          
          <div className="col-lg-6 col-md-6">
            <div className="chart-card w-100 h-100 d-flex flex-column">
              <h5 className="chart-title">Map Overview</h5>
              <div className="flex-grow-1 d-flex align-items-center justify-content-center overflow-hidden">
                {selectedState === "india" ? (
                  <IndiaMap onStateClick={(stateKey) => setSelectedState(stateKey)} />
                ) : (
                  <ActiveMap />
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-6">
            <BarChartComponent 
               title="Vehicle Type" 
               data={data.bar1} 
            />
          </div>

          <div className="col-lg-6 col-md-6">
            <BarChartComponent 
               title="Payment Mode"
               data={data.pie1} 
            />
          </div>

          <div className="col-lg-6 col-md-6">
            <PieChartComponent 
               title="Category" 
               data={data.pie2} 
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashboardCharts;