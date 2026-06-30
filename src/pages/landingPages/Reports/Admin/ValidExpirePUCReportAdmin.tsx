import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
import "../../../../assets/styles/dashboardmenu.css";
import ValidExpirePUCReportAdminService from "../../../../services/menu/Reports/ValidExpirePUCReportAdminService";


const vehicleCategories = [
  "All", "Motor Cycle/Scooter", "Motor Cycle/Scooter-With Side Car", "Moped",
  "Motorised Cycle (CC > 25cc)", "Three Wheeler (Personal)", "Motor Car",
  "Fork Lift", "Vehicle Fitted With Rig", "Vehicle Fitted With Generator",
  "Vehicle Fitted With Compressor", "Crane Mounted Vehicle", "Agricultural Tractor",
  "Power Tiller", "Private Service Vehicle (Individual Use)", "Tow Truck",
  "Camper Van / Trailer (Private Use)", "Recovery Vehicle", "Breakdown Van",
  "Tree Trimming Vehicle", "Tower Wagon", "Omni Bus (Private Use)",
  "Construction Equipment vehicle", "Excavator (NT)", "Road Roller",
  "Harvester", "Bulldozer", "Earth Moving Equipment", "Trailer (Agricultural)",
  "TRAILER FOR PERSONAL USE", "Motor Cycle/Scooter-With Side Car(T)",
  "e-Rickshaw(P)", "e-Rickshaw with Cart (G)", "Motor Cycle/Scooter-Used For Hire",
  "Motor Cycle/Scooter-With Trailer", "Goods Carrier", "Three Wheeler (Goods)",
  "Three Wheeler (Passenger)", "Luxury Cab", "Tractor (Commercial)",
  "Power Tiller (Commercial)", "Mobile Canteen", "Private Service Vehicle",
  "Maxi Cab", "Motor Cab", "Mobile Clinic", "X-Ray Van", "Library Van",
  "Mobile Workshop", "Ambulance", "Animal Ambulance", "Camper Van / Trailer",
  "Cash Van", "Bus", "Educational Institution Bus", "Hearses", "Articulated Vehicle",
  "Dumper", "Omni Bus", "Snorked Ladders", "Fire Tenders", "Fire Fighting Vehicle",
  "Auxiliary Trailer", "Construction Equipment Vehicle (Commercial)",
  "TRAILER (COMMERCIAL)", "Excavator (Commercial)", "Semi-Trailer (Commercial)",
  "Tractor-trolley(Commercial)", "Quadra Cycle(Private)", "Quadra Cycle(Commercial)",
  "MMV- HAULAGE VEHICLE", "Heavy Goods Vehicle", "HMV- HAULAGE VEHICLE",
  "HGV - FIRE FIGHTING VEHICLE", "HGV-DRIVING SCHOOL VEHICLE",
  "LMV - JEEPS DRAWING TRAILORS", "HGV - GOODS CARRIER TANKER",
  "INVALID CARRIAGE - MOTOR CYCLE", "LMV - TOWER WAGON", "LGV - OIL TANKER",
  "MGV - TRAILER (AGRICULTURE PURPOSE)", "MPMV - OMNIBUS", "IMPORTED MOTOR VEHICLE",
  "MOTOR CYCLE - M/CYCL.(WITH SIDE CAR)", "HPMV - OMNIBUS", "HGV - TIPPER ",
  "HGV - GOODS TRUCK CONTAINER", "LMV - GOODS TRUCK CONTAINER", "MMV - AMBULANCE",
  "LMV - AMBULANCE", "HGV - ROAD ROLLER", "Vintage Motor Vehicle",
  "Armoured/Specialised vehicle", "Adapted Vehicle", "Modular Hydraulic Trailer",
  "MOTOR CARAVAN", "2-3 Combi (Private)", "2-3 Combi (Passanger)",
  "2-3 Combi (Goods)", "Puller Tractor", "School Bus"
];

const historyData = [
    {
        OffName: "Contai",
        vehicleClass: "LGV - OIL TANKER",
        registeredVehicle: "150",
        vehiclePucc: "120",
        expirePucc: "30"
    },
    {
        OffName: "Barrackpore",
        vehicleClass: "Motor Car",
        registeredVehicle: "540",
        vehiclePucc: "400",
        expirePucc: "140"
    },
    {
        OffName: "Barasat",
        vehicleClass: "Motor Cycle/Scooter",
        registeredVehicle: "1200",
        vehiclePucc: "900",
        expirePucc: "300"
    }
];

const ValidExpirePUCReportAdmin = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredData, setFilteredData] = useState(historyData);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const inputStyle = { width: "350px" };

  const handleGetDetails = () => {
    ValidExpirePUCReportAdminService();
    setCurrentPage(1);
  };

  // HANDLER: Reset the filters
  const handleReset = () => {
    setSelectedCategory("All");
    setFilteredData(historyData);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      {/* HEADER & SEARCH CARD */}
      <div className="container mt-4">
        <div className=" mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>Valid Expire Pucc Report</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="d-flex flex-row justify-content-center">
                    <form className="d-flex flex-column align-items-center w-100" onSubmit={(e) => e.preventDefault()}>
                        <div className="d-flex flex-column align-items-start mb-3 mx-2">
                            <label className="fw-medium mb-2 text-start">
                                Vehicle Category <span className="text-danger">*</span>
                            </label>
                            <select
                                className="form-select mb-2"
                                style={inputStyle}
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                {vehicleCategories.map((category, index) => (
                                    <option key={index} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </form>
                </div>
                
                <div>
                <div className="d-flex flex-row justify-content-center align-items-center gap-3 mt-3">
                    <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleGetDetails}>Get Details</button>
                    </div>
                    
                    <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button" onClick={handleReset}>Reset</button>
                    </div>
                    
                    <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button">Download Excel</button>
                    </div>    
                </div>
                </div>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              
              {/*PDF Export */}
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                    <span className="fw-semibold me-3">Export to pdf</span>
                    <a
                      href="#"
                      download={"valid_expire_pucc_report.pdf"}
                      title="Download report"
                      className="d-flex align-items-center text-decoration-none"
                    >
                      <FaFilePdf size="1.8em" className="text-danger" />
                    </a>
                </div>
              </div>

              {/* Table */}
              <div className="table-responsive">
                <table className="table table-hover align-middle text-center" id="tab_PUC_cert">
                  <thead className="table-light align-middle">
                    <tr>
                      <th>Office name</th>
                      <th>vehicle class</th>
                      <th>registered vehicle</th>
                      <th>vehicle pucc</th>
                      <th>expire pucc</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.OffName}</td>
                          <td>{row.vehicleClass}</td>
                          <td>{row.registeredVehicle}</td>
                          <td>{row.vehiclePucc}</td>
                          <td>{row.expirePucc}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="text-center text-muted py-4">
                          No history details found for the selected category.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Bottom Pagination */}
              {totalPage > 0 && (
                <div className="d-flex justify-content-center mt-3">
                    <Pagination
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    totalPage={totalPage}
                    />
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValidExpirePUCReportAdmin;