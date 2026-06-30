import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
// import IssuedPUCCCertificatesservice from "../../../../services/menu/Reports/IssuedPUCCCertificates";
import "../../../../assets/styles/dashboardmenu.css";

const historyData = 
[
  {
    SNo: "1048579",
    PUCCCenterCode: "DL003014",
    PUCCCenterName: "Indiranagar Emission Hub",
    PUCCCenterAddress: "100 Feet Road, Indiranagar, Bengaluru - 560038",
    Office: "RTO Bengaluru East (KA-03)",
    VehicleNumber: "KA03MX4321",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061566",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "4 Wheeler Petrol (LMV)",
    NormsFollows: "Bharat Stage VI (BS-VI)",
    TestResult: "PASS",
    PrescribedStandardCO: "0.50",
    EmissionLevelOfCO: "0.08",
    EmissionLevelOfCOCorrected: "0.08",
    PrescribedStandardHC: "200",
    EmissionLevelOfHC: "45",
    EmissionLevelOfO2: "0.03",
    EmissionLevelOfCO2: "14.80",
    PrescribedHighIdleLimitLambdaRPM: "1.000 +/- 0.03",
    LambdaValue: "0.998",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "N/A",
    KValue: "N/A",
    MinRPM: "750",
    MaxRPM: "2900",
    TransactionDate: "2026-06-15 14:15:33",
    Maker: "Honda",
    Model: "City i-VTEC",
    Stroke: "4-Stroke"
  },
  {
    SNo: "1048580",
    PUCCCenterCode: "TN007042",
    PUCCCenterName: "Adyar Green Check Center",
    PUCCCenterAddress: "LB Road, Adyar, Chennai - 600020",
    Office: "RTO Chennai South (TN-07)",
    VehicleNumber: "TN07BY9999",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061555",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "2 Wheeler Petrol",
    NormsFollows: "Bharat Stage VI (BS-VI)",
    TestResult: "PASS",
    PrescribedStandardCO: "1.00",
    EmissionLevelOfCO: "0.42",
    EmissionLevelOfCOCorrected: "0.42",
    PrescribedStandardHC: "600",
    EmissionLevelOfHC: "180",
    EmissionLevelOfO2: "0.11",
    EmissionLevelOfCO2: "12.10",
    PrescribedHighIdleLimitLambdaRPM: "N/A",
    LambdaValue: "N/A",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "N/A",
    KValue: "N/A",
    MinRPM: "1300",
    MaxRPM: "1500",
    TransactionDate: "2026-06-15 14:18:22",
    Maker: "TVS",
    Model: "Apache RTR",
    Stroke: "4-Stroke"
  },
  {
    SNo: "1048581",
    PUCCCenterCode: "HR026089",
    PUCCCenterName: "Cyber City Auto Emission",
    PUCCCenterAddress: "DLF Phase 3, Gurugram - 122002",
    Office: "RTO Gurugram (HR-26)",
    VehicleNumber: "HR26ED7777",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061544",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "4 Wheeler Diesel (LMV)",
    NormsFollows: "Bharat Stage IV (BS-IV)",
    TestResult: "FAIL",
    PrescribedStandardCO: "N/A",
    EmissionLevelOfCO: "N/A",
    EmissionLevelOfCOCorrected: "N/A",
    PrescribedStandardHC: "N/A",
    EmissionLevelOfHC: "N/A",
    EmissionLevelOfO2: "N/A",
    EmissionLevelOfCO2: "N/A",
    PrescribedHighIdleLimitLambdaRPM: "N/A",
    LambdaValue: "N/A",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "2.45",
    KValue: "1.85",
    MinRPM: "800",
    MaxRPM: "4500",
    TransactionDate: "2026-06-15 14:22:11",
    Maker: "Mahindra",
    Model: "Scorpio-N",
    Stroke: "4-Stroke"
  },
  {
    SNo: "1048582",
    PUCCCenterCode: "TS009021",
    PUCCCenterName: "HiTech Pollution Zone",
    PUCCCenterAddress: "Madhapur Main Road, Hyderabad - 500081",
    Office: "RTO Hyderabad Middle (TS-09)",
    VehicleNumber: "TS09EX5566",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061533",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "3 Wheeler CNG",
    NormsFollows: "Bharat Stage VI (BS-VI)",
    TestResult: "PASS",
    PrescribedStandardCO: "1.20",
    EmissionLevelOfCO: "0.35",
    EmissionLevelOfCOCorrected: "0.35",
    PrescribedStandardHC: "400",
    EmissionLevelOfHC: "110",
    EmissionLevelOfO2: "0.20",
    EmissionLevelOfCO2: "10.50",
    PrescribedHighIdleLimitLambdaRPM: "N/A",
    LambdaValue: "N/A",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "N/A",
    KValue: "N/A",
    MinRPM: "1000",
    MaxRPM: "1200",
    TransactionDate: "2026-06-15 14:25:00",
    Maker: "Bajaj",
    Model: "RE Optima",
    Stroke: "4-Stroke"
  },
  {
    SNo: "1048583",
    PUCCCenterCode: "GJ001054",
    PUCCCenterName: "Ashram Road Eco Check",
    PUCCCenterAddress: "Near Income Tax Circle, Ahmedabad - 380009",
    Office: "RTO Ahmedabad West (GJ-01)",
    VehicleNumber: "GJ01ZZ1122",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061522",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "4 Wheeler Petrol (LMV)",
    NormsFollows: "Bharat Stage IV (BS-IV)",
    TestResult: "PASS",
    PrescribedStandardCO: "0.50",
    EmissionLevelOfCO: "0.22",
    EmissionLevelOfCOCorrected: "0.22",
    PrescribedStandardHC: "200",
    EmissionLevelOfHC: "78",
    EmissionLevelOfO2: "0.08",
    EmissionLevelOfCO2: "13.90",
    PrescribedHighIdleLimitLambdaRPM: "1.000 +/- 0.03",
    LambdaValue: "1.012",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "N/A",
    KValue: "N/A",
    MinRPM: "850",
    MaxRPM: "3100",
    TransactionDate: "2026-06-15 14:28:44",
    Maker: "Tata",
    Model: "Altroz iTurbo",
    Stroke: "4-Stroke"
  },
  {
    SNo: "1048584",
    PUCCCenterCode: "UP016073",
    PUCCCenterName: "Noida Sector 63 Emission Lab",
    PUCCCenterAddress: "H-Block, Sector 63, Noida - 201301",
    Office: "RTO Noida (UP-16)",
    VehicleNumber: "UP16AB8888",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061511",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "4 Wheeler Diesel (LMV)",
    NormsFollows: "Bharat Stage VI (BS-VI)",
    TestResult: "PASS",
    PrescribedStandardCO: "N/A",
    EmissionLevelOfCO: "N/A",
    EmissionLevelOfCOCorrected: "N/A",
    PrescribedStandardHC: "N/A",
    EmissionLevelOfHC: "N/A",
    EmissionLevelOfO2: "N/A",
    EmissionLevelOfCO2: "N/A",
    PrescribedHighIdleLimitLambdaRPM: "N/A",
    LambdaValue: "N/A",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "1.50",
    KValue: "0.38",
    MinRPM: "800",
    MaxRPM: "4000",
    TransactionDate: "2026-06-15 14:32:10",
    Maker: "Kia",
    Model: "Seltos CRDi",
    Stroke: "4-Stroke"
  },
  {
    SNo: "1048585",
    PUCCCenterCode: "DL002005",
    PUCCCenterName: "Connaught Place Green Labs",
    PUCCCenterAddress: "Outer Circle, Connaught Place, New Delhi - 110001",
    Office: "RTO Delhi Connaught Place (DL-02)",
    VehicleNumber: "DL2CAT5555",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061500",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "4 Wheeler Petrol (LMV)",
    NormsFollows: "Bharat Stage VI (BS-VI)",
    TestResult: "FAIL",
    PrescribedStandardCO: "0.50",
    EmissionLevelOfCO: "0.78",
    EmissionLevelOfCOCorrected: "0.76",
    PrescribedStandardHC: "200",
    EmissionLevelOfHC: "245",
    EmissionLevelOfO2: "0.45",
    EmissionLevelOfCO2: "10.20",
    PrescribedHighIdleLimitLambdaRPM: "1.000 +/- 0.03",
    LambdaValue: "1.095",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "N/A",
    KValue: "N/A",
    MinRPM: "900",
    MaxRPM: "3200",
    TransactionDate: "2026-06-15 14:36:55",
    Maker: "Renault",
    Model: "Kwid",
    Stroke: "4-Stroke"
  },
  {
    SNo: "1048586",
    PUCCCenterCode: "MH012099",
    PUCCCenterName: "Kothrud Fuel Line Testing",
    PUCCCenterAddress: "Karve Road, Kothrud, Pune - 411038",
    Office: "RTO Pune (MH-12)",
    VehicleNumber: "MH12FG2468",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061512",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "2 Wheeler Petrol",
    NormsFollows: "Bharat Stage IV (BS-IV)",
    TestResult: "PASS",
    PrescribedStandardCO: "3.00",
    EmissionLevelOfCO: "1.89",
    EmissionLevelOfCOCorrected: "1.89",
    PrescribedStandardHC: "3000",
    EmissionLevelOfHC: "1420",
    EmissionLevelOfO2: "0.22",
    EmissionLevelOfCO2: "11.10",
    PrescribedHighIdleLimitLambdaRPM: "N/A",
    LambdaValue: "N/A",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "N/A",
    KValue: "N/A",
    MinRPM: "1250",
    MaxRPM: "1450",
    TransactionDate: "2026-06-15 14:41:02",
    Maker: "Royal Enfield",
    Model: "Classic 350",
    Stroke: "4-Stroke"
  },
  {
    SNo: "1048587",
    PUCCCenterCode: "KL001031",
    PUCCCenterName: "Trivandrum Auto Care",
    PUCCCenterAddress: "MG Road, Palayam, Thiruvananthapuram - 695001",
    Office: "RTO Thiruvananthapuram (KL-01)",
    VehicleNumber: "KL01CH1357",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061523",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "4 Wheeler Diesel (LMV)",
    NormsFollows: "Bharat Stage VI (BS-VI)",
    TestResult: "PASS",
    PrescribedStandardCO: "N/A",
    EmissionLevelOfCO: "N/A",
    EmissionLevelOfCOCorrected: "N/A",
    PrescribedStandardHC: "N/A",
    EmissionLevelOfHC: "N/A",
    EmissionLevelOfO2: "N/A",
    EmissionLevelOfCO2: "N/A",
    PrescribedHighIdleLimitLambdaRPM: "N/A",
    LambdaValue: "N/A",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "1.50",
    KValue: "0.29",
    MinRPM: "700",
    MaxRPM: "3950",
    TransactionDate: "2026-06-15 14:45:18",
    Maker: "Toyota",
    Model: "Innova Crysta",
    Stroke: "4-Stroke"
  },
  {
    SNo: "1048588",
    PUCCCenterCode: "CH001012",
    PUCCCenterName: "Sector 17 Emission Spot",
    PUCCCenterAddress: "Jan Marg, Sector 17, Chandigarh - 160017",
    Office: "RTO Chandigarh (CH-01)",
    VehicleNumber: "CH01GZ1000",
    ContactNo:"9999999999",
    PUCCCertificateNumber: "PUB2026061534",
    PUCCFrom: "2026-06-15",
    PUCCUpto: "2026-12-14",
    VehicleType: "4 Wheeler Petrol (LMV)",
    NormsFollows: "Bharat Stage VI (BS-VI)",
    TestResult: "PASS",
    PrescribedStandardCO: "0.50",
    EmissionLevelOfCO: "0.05",
    EmissionLevelOfCOCorrected: "0.05",
    PrescribedStandardHC: "200",
    EmissionLevelOfHC: "31",
    EmissionLevelOfO2: "0.01",
    EmissionLevelOfCO2: "15.10",
    PrescribedHighIdleLimitLambdaRPM: "1.000 +/- 0.03",
    LambdaValue: "1.001",
    MeasuredHighIdleEmissionLambdaRPM:"0.02",
    LightAbsorptionCoefficient: "N/A",
    KValue: "N/A",
    MinRPM: "800",
    MaxRPM: "3000",
    TransactionDate: "2026-06-15 14:50:05",
    Maker: "Skoda",
    Model: "Slavia TSI",
    Stroke: "4-Stroke"
  }
];


const EPollutionReportSiteVerifier = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [fromdate, setfromdate] = useState("");
  const [todate, settodate] = useState("");
  
  // NEW STATE: Holds the currently displayed data
  const [filteredData, setFilteredData] = useState(historyData);

  const rowsPerPage = 5;
  const lastRowIndex = currentPage * rowsPerPage;
  const firstRowIndex = lastRowIndex - rowsPerPage;
  
  // Update rendering to use filteredData instead of historyData
  const currentRows = filteredData.slice(firstRowIndex, lastRowIndex);
  const totalPage = Math.ceil(filteredData.length / rowsPerPage);

  const labelStyle = { width: "180px", textAlign: "left" };
  const inputStyle = { width: "350px" };

 // HELPER: Convert "DD-MM-YYYY HH:MM:SS" string to a numeric timestamp
  const parseTableDate = (dateString: string) => {
    const [datePart] = dateString.split(' ');
    const [day, month, year] = datePart.split('-');
    return new Date(`${year}-${month}-${day}`).getTime();
  };

  // HANDLER: Filter the data based on selected dates
  const handleGetDetails = () => {
    if (!fromdate || !todate) {
        alert("Please select both 'From' and 'To' dates.");
        return;
    }

    // Convert input strings (YYYY-MM-DD) to timestamps
    const fromTime = new Date(fromdate).getTime();
    // Add 86399999ms (almost a full day) to include the entire 'To' date
    const toTime = new Date(todate).getTime() + 86399999; 

    const newFilteredData = historyData.filter((item) => {
        const itemTime = parseTableDate(item.TransactionDate);
        return itemTime >= fromTime && itemTime <= toTime;
    });

    setFilteredData(newFilteredData);
    setCurrentPage(1); // Reset pagination to the first page
  };

  // HANDLER: Reset the filters
  const handleReset = () => {
    setfromdate("");
    settodate("");
    setFilteredData(historyData);
    setCurrentPage(1);
  };

  return (
    <div className="section-body" id="card_comp">
      {/* HEADER & SEARCH CARD */}
      <div className="container mt-4">
        <div className="mb-4">
          <h4 id="issuePUCcol" className="mb-4">
            <strong>E-Pollution Report</strong>
          </h4>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="mb-4">
                    <label className="fw-medium me-3 mb-2 pe-3" style={{width: "180px", textAlign: "left"}}>
                         Machine Type
                    </label>
                    <select
                    className="form-select"
                    >
                        <option value="">All</option>
                        <option value="opacitymeter">Opacity Meter (DIESEL)</option>
                        <option value="MGA">Multi Gas Analyser (PETROL)</option>
                    </select>
                </div>
                <div className="d-flex flex-row">
                    <form className="d-flex flex-column align-items-center" onSubmit={(e) => e.preventDefault()}>
                        
                       
                        
                        <div className="d-flex flex-column align-items-start mb-3 mx-2 me-5">
                            <label className="fw-medium me-3 mb-2 pe-3" style={{width: "180px", textAlign: "left"}}>
                                From date <span className="text-danger">*</span>
                            </label>
                            <input
                                className="form-control mb-2"
                                placeholder="Enter from date..."
                                style={inputStyle}
                                maxLength={10}
                                value={fromdate}
                                onChange={(e) => setfromdate(e.target.value)}
                                type="date"
                            />
                        </div>
                    </form>
                    <form className="d-flex flex-column align-items-center" onSubmit={(e) => e.preventDefault()}>
                        <div className="d-flex flex-column align-items-start mb-3 mx-2">
                            <label className="fw-medium me-3 mb-2" style={{width: "180px", textAlign: "left"}}>
                                To date <span className="text-danger">*</span>
                            </label>
                            <input
                                type="date"
                                className="form-control mb-2"
                                placeholder="Enter to date..."
                                style={inputStyle}
                                maxLength={10}
                                value={todate}
                                onChange={(e) => settodate(e.target.value)}
                            />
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
                      download={"certificate_issued_report.pdf"}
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
                      <th>S. No.</th>
                      <th>PUCC Center Code</th>
                      <th>PUCC Center Name</th>
                      <th>PUCC Center Address</th>
                      <th>Office</th>
                      <th>Vehicle Number</th>
                      <th>Contact Number</th>
                      <th>PUCC Certificate Number</th>
                      <th>PUCC From</th>
                      <th>PUCC Upto</th>
                      <th>Vehicle Type</th>
                      <th>Norms Follows</th>
                      <th>Test Result</th>
                      <th>Prescribed Standard CO</th>
                      <th>Emission level of CO</th>
                      <th>Emission level of CO corrected</th>
                      <th>Prescribed Standard HC</th>
                      <th>Emission level of HC</th>
                      <th>Emission level of O2</th>
                      <th>Emission level of CO2</th>
                      <th>Prescribed High Idle Limit Lambda RPM</th>
                      <th>Lambda Value</th>
                      <th>Measured High Idle Limit Lambda RPM</th>
                      <th>Light Absorption Coefficient</th>
                      <th>K-Value</th>
                      <th>Min RPM</th>
                      <th>Max RPM</th>
                      <th>Transaction Date</th>
                      <th>Maker</th>
                      <th>Model</th>
                      <th>Stroke</th>
                      </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.SNo}</td>
                          <td>{row.SNo}</td>
                          <td>{row.PUCCCenterCode}</td>
                          <td>{row.PUCCCenterAddress}</td>
                          <td>{row.Office}</td>
                          <td>{row.VehicleNumber}</td>
                          <td>{row.ContactNo}</td> 
                          <td>{row.PUCCCertificateNumber}</td>
                          <td>{row.PUCCFrom}</td>
                          <td>{row.PUCCUpto}</td>
                          <td>{row.VehicleType}</td> 
                          <td>{row.NormsFollows}</td>
                          <td>{row.TestResult}</td>
                          <td>{row.PrescribedStandardCO}</td>
                          <td>{row.EmissionLevelOfCO}</td>
                          <td>{row.EmissionLevelOfCOCorrected}</td>
                          <td>{row.PrescribedStandardHC}</td>
                          <td>{row.EmissionLevelOfHC}</td>
                          <td>{row.EmissionLevelOfO2}</td>
                          <td>{row.EmissionLevelOfCO2}</td>
                          <td>{row.PrescribedHighIdleLimitLambdaRPM}</td>
                          <td>{row.LambdaValue}</td>
                          <td>{row.MeasuredHighIdleEmissionLambdaRPM}</td>
                          <td>{row.LightAbsorptionCoefficient}</td>
                          <td>{row.KValue}</td>
                          <td>{row.MinRPM}</td>
                          <td>{row.MaxRPM}</td>
                          <td>{row.TransactionDate}</td>
                          <td>{row.Maker}</td>
                          <td>{row.Model}</td>
                          <td>{row.Stroke}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={17} className="text-center text-muted py-4">
                          No history details found for the selected date range.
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

export default EPollutionReportSiteVerifier;