import { useState, useEffect } from "react";
import { FaFilePdf } from "react-icons/fa6";
import Pagination from "../../../../components/common/Pagination";
import "../../../../assets/styles/Pagination.css";
// import IssuedPUCCCertificatesservice from "../../../../services/menu/Reports/IssuedPUCCCertificates";
import "../../../../assets/styles/dashboardmenu.css";

const historyData = [
  {
    SNo: "1",
    AuthPuccCenterCode: "WB031234",
    PUCCCenterName: "AAKS",
    OwnerName: "Prabhat",
    Latitude: "18.3000",
    Longitude: "-64.8253",
    MobileNo: "9999999999",
    EmailID: "prabhat@gmail.com",
    CenterValidFrom: "2026-06-15",
    CenterValidUpto: "2026-12-14",
    MachineType: "Opacity Meter",
    RTO: "WB31-CONTAI RTO",
    PUCCenterAddress: "Contai",
    PUCCenterApprovalStatus: "Active",
    PucCenterCurrentStatus: "Cancelled",
    AccountCreatedOn: "2024-09-23T10:40:03.000",
    ManufacturerName: "Netel(India)Ltd.",
    Model: "DiGas32",
    SerialNo: "XCF123",
    AMCValidFromDate: "2026-05-12",
    AMCValidUptoDate: "2027-05-12",
    CallibrationValidFromDate: "2026-05-12",
    CallibrationValidUptoDate: "2027-05-12",
  },
  {
    SNo: "2",
    AuthPuccCenterCode: "WB011235",
    PUCCCenterName: "Green Emission",
    OwnerName: "Rahul Das",
    Latitude: "22.5726",
    Longitude: "88.3639",
    MobileNo: "9876543210",
    EmailID: "rahul@gmail.com",
    CenterValidFrom: "2026-01-10",
    CenterValidUpto: "2027-01-09",
    MachineType: "Gas Analyzer",
    RTO: "WB01-KOLKATA RTO",
    PUCCenterAddress: "Kolkata",
    PUCCenterApprovalStatus: "Active",
    PucCenterCurrentStatus: "Running",
    AccountCreatedOn: "2024-08-14T09:30:00.000",
    ManufacturerName: "AVL India",
    Model: "AVL500",
    SerialNo: "AVL500001",
    AMCValidFromDate: "2026-01-10",
    AMCValidUptoDate: "2027-01-09",
    CallibrationValidFromDate: "2026-02-01",
    CallibrationValidUptoDate: "2027-02-01",
  },
  {
    SNo: "3",
    AuthPuccCenterCode: "WB021236",
    PUCCCenterName: "Eco Check",
    OwnerName: "Suman Roy",
    Latitude: "23.5500",
    Longitude: "87.3200",
    MobileNo: "9123456780",
    EmailID: "suman@gmail.com",
    CenterValidFrom: "2026-03-20",
    CenterValidUpto: "2027-03-19",
    MachineType: "Opacity Meter",
    RTO: "WB02-ASANSOL RTO",
    PUCCenterAddress: "Asansol",
    PUCCenterApprovalStatus: "Pending",
    PucCenterCurrentStatus: "Inactive",
    AccountCreatedOn: "2025-01-05T11:15:00.000",
    ManufacturerName: "Netel(India)Ltd.",
    Model: "SmokeX200",
    SerialNo: "SMK200345",
    AMCValidFromDate: "2026-03-20",
    AMCValidUptoDate: "2027-03-19",
    CallibrationValidFromDate: "2026-03-25",
    CallibrationValidUptoDate: "2027-03-25",
  },
  {
    SNo: "4",
    AuthPuccCenterCode: "WB041237",
    PUCCCenterName: "Auto Test Hub",
    OwnerName: "Anirban Ghosh",
    Latitude: "22.6200",
    Longitude: "88.4000",
    MobileNo: "9988776655",
    EmailID: "anirban@gmail.com",
    CenterValidFrom: "2026-02-15",
    CenterValidUpto: "2027-02-14",
    MachineType: "Gas Analyzer",
    RTO: "WB04-HOWRAH RTO",
    PUCCenterAddress: "Howrah",
    PUCCenterApprovalStatus: "Active",
    PucCenterCurrentStatus: "Running",
    AccountCreatedOn: "2024-11-11T08:20:00.000",
    ManufacturerName: "Bosch",
    Model: "Bosch GX1",
    SerialNo: "BOS123987",
    AMCValidFromDate: "2026-02-15",
    AMCValidUptoDate: "2027-02-14",
    CallibrationValidFromDate: "2026-02-18",
    CallibrationValidUptoDate: "2027-02-18",
  },
  {
    SNo: "5",
    AuthPuccCenterCode: "WB051238",
    PUCCCenterName: "Emission Point",
    OwnerName: "Amit Shaw",
    Latitude: "22.4500",
    Longitude: "87.9800",
    MobileNo: "9001234567",
    EmailID: "amit@gmail.com",
    CenterValidFrom: "2026-04-01",
    CenterValidUpto: "2027-03-31",
    MachineType: "Opacity Meter",
    RTO: "WB05-HALDIA RTO",
    PUCCenterAddress: "Haldia",
    PUCCenterApprovalStatus: "Rejected",
    PucCenterCurrentStatus: "Closed",
    AccountCreatedOn: "2025-02-17T14:00:00.000",
    ManufacturerName: "Netel(India)Ltd.",
    Model: "SmokePro",
    SerialNo: "SP00987",
    AMCValidFromDate: "2026-04-01",
    AMCValidUptoDate: "2027-03-31",
    CallibrationValidFromDate: "2026-04-05",
    CallibrationValidUptoDate: "2027-04-05",
  },
  {
    SNo: "6",
    AuthPuccCenterCode: "WB061239",
    PUCCCenterName: "Clean Drive",
    OwnerName: "Koushik Sen",
    Latitude: "22.3400",
    Longitude: "87.3200",
    MobileNo: "9011122233",
    EmailID: "koushik@gmail.com",
    CenterValidFrom: "2026-05-10",
    CenterValidUpto: "2027-05-09",
    MachineType: "Gas Analyzer",
    RTO: "WB06-KHARAGPUR RTO",
    PUCCenterAddress: "Kharagpur",
    PUCCenterApprovalStatus: "Active",
    PucCenterCurrentStatus: "Running",
    AccountCreatedOn: "2024-12-08T15:10:00.000",
    ManufacturerName: "AVL India",
    Model: "EcoScan",
    SerialNo: "ECO8899",
    AMCValidFromDate: "2026-05-10",
    AMCValidUptoDate: "2027-05-09",
    CallibrationValidFromDate: "2026-05-12",
    CallibrationValidUptoDate: "2027-05-12",
  },
  {
    SNo: "7",
    AuthPuccCenterCode: "WB071240",
    PUCCCenterName: "Eco Fuel Test",
    OwnerName: "Subhajit Paul",
    Latitude: "26.7200",
    Longitude: "88.4300",
    MobileNo: "9345678912",
    EmailID: "subhajit@gmail.com",
    CenterValidFrom: "2026-01-25",
    CenterValidUpto: "2027-01-24",
    MachineType: "Opacity Meter",
    RTO: "WB07-SILIGURI RTO",
    PUCCenterAddress: "Siliguri",
    PUCCenterApprovalStatus: "Pending",
    PucCenterCurrentStatus: "Under Review",
    AccountCreatedOn: "2025-01-15T13:30:00.000",
    ManufacturerName: "Bosch",
    Model: "SmokeCheck",
    SerialNo: "SC22110",
    AMCValidFromDate: "2026-01-25",
    AMCValidUptoDate: "2027-01-24",
    CallibrationValidFromDate: "2026-01-28",
    CallibrationValidUptoDate: "2027-01-28",
  },
  {
    SNo: "8",
    AuthPuccCenterCode: "WB081241",
    PUCCCenterName: "Vehicle Care",
    OwnerName: "Debasish Dey",
    Latitude: "23.2300",
    Longitude: "87.8600",
    MobileNo: "9456123789",
    EmailID: "debasish@gmail.com",
    CenterValidFrom: "2026-06-05",
    CenterValidUpto: "2027-06-04",
    MachineType: "Gas Analyzer",
    RTO: "WB08-DURGAPUR RTO",
    PUCCenterAddress: "Durgapur",
    PUCCenterApprovalStatus: "Active",
    PucCenterCurrentStatus: "Running",
    AccountCreatedOn: "2025-03-02T12:10:00.000",
    ManufacturerName: "AVL India",
    Model: "GX900",
    SerialNo: "GX90876",
    AMCValidFromDate: "2026-06-05",
    AMCValidUptoDate: "2027-06-04",
    CallibrationValidFromDate: "2026-06-07",
    CallibrationValidUptoDate: "2027-06-07",
  },
  {
    SNo: "9",
    AuthPuccCenterCode: "WB091242",
    PUCCCenterName: "Auto Emission Hub",
    OwnerName: "Bikash Mondal",
    Latitude: "23.6800",
    Longitude: "86.9800",
    MobileNo: "9765432109",
    EmailID: "bikash@gmail.com",
    CenterValidFrom: "2026-07-01",
    CenterValidUpto: "2027-06-30",
    MachineType: "Opacity Meter",
    RTO: "WB09-PURULIA RTO",
    PUCCenterAddress: "Purulia",
    PUCCenterApprovalStatus: "Active",
    PucCenterCurrentStatus: "Suspended",
    AccountCreatedOn: "2025-04-18T10:45:00.000",
    ManufacturerName: "Netel(India)Ltd.",
    Model: "OP900",
    SerialNo: "OP99887",
    AMCValidFromDate: "2026-07-01",
    AMCValidUptoDate: "2027-06-30",
    CallibrationValidFromDate: "2026-07-05",
    CallibrationValidUptoDate: "2027-07-05",
  },
  {
    SNo: "10",
    AuthPuccCenterCode: "WB101243",
    PUCCCenterName: "Emission Experts",
    OwnerName: "Sourav Mitra",
    Latitude: "22.7400",
    Longitude: "88.3700",
    MobileNo: "9812345678",
    EmailID: "sourav@gmail.com",
    CenterValidFrom: "2026-08-15",
    CenterValidUpto: "2027-08-14",
    MachineType: "Gas Analyzer",
    RTO: "WB10-BARASAT RTO",
    PUCCenterAddress: "Barasat",
    PUCCenterApprovalStatus: "Active",
    PucCenterCurrentStatus: "Running",
    AccountCreatedOn: "2025-05-10T16:20:00.000",
    ManufacturerName: "Bosch",
    Model: "EcoPro X",
    SerialNo: "EPX77889",
    AMCValidFromDate: "2026-08-15",
    AMCValidUptoDate: "2027-08-14",
    CallibrationValidFromDate: "2026-08-18",
    CallibrationValidUptoDate: "2027-08-18",
  },
];

const RegisterPUCCUserAdmin = () => {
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
        const itemTime = parseTableDate(item.AccountCreatedOn);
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
            <strong>Registered PUCC Users</strong>
          </h4>
        </div>

        

        {/* TABLE SECTION */}
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="bg-white p-4 rounded-3 shadow-sm border">
              
              {/*PDF Export */}
              <div className="d-flex flex-row justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                    <div className="d-flex flex-row align-items-center">
                    <button className="btn btn-outline-secondary" type="button">Download Excel</button>
                    </div>  
                </div>
                <div className=" d-flex flex-row gap-2 justify-content-start">
                  <span className="fw-semibold">Export to PDF</span>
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
                      <th>Authorised PUCC Center Code</th>
                      <th>PUCC Center Name</th>
                      <th>Owner Name</th>
                      <th>Latitude</th>
                      <th>Longitude</th>
                      <th>Mobile Number</th>
                      <th>Email ID</th>
                      <th>Center Valid From</th>
                      <th>Center Valid Upto</th>
                      <th>Machine Type</th>
                      <th>RTO</th>
                      <th>PUC Center Address</th>
                      <th>PUC Center Approval Status</th>
                      <th>PUC Center Current Status</th>
                      <th>Account Created On</th>
                      <th>Manufacturer Name</th>
                      <th>Model</th>
                      <th>Serial No.</th>
                      <th>AMC Valid From Date</th>
                      <th>AMC Valid Upto Date</th>
                      <th>Callibration Valid From Date</th>
                      <th>Callibration Valid To Date</th>
                      </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((row, index) => (
                        <tr key={index}>
                          <td className="text-start">{row.SNo}</td>
                          <td>{row.AuthPuccCenterCode}</td>
                          <td>{row.PUCCCenterName}</td>
                          <td>{row.OwnerName}</td>
                          <td>{row.Latitude}</td>
                          <td>{row.Longitude}</td> 
                          <td>{row.MobileNo}</td>
                          <td>{row.EmailID}</td>
                          <td>{row.CenterValidFrom}</td>
                          <td>{row.CenterValidUpto}</td> 
                          <td>{row.MachineType}</td>
                          <td>{row.RTO}</td>
                          <td>{row.PUCCenterAddress}</td>
                          <td>{row.PUCCenterApprovalStatus}</td>
                          <td>{row.PucCenterCurrentStatus}</td>
                          <td>{row.AccountCreatedOn}</td>
                          <td>{row.ManufacturerName}</td>
                          <td>{row.Model}</td>
                          <td>{row.SerialNo}</td>
                          <td>{row.AMCValidFromDate}</td>
                          <td>{row.AMCValidUptoDate}</td>
                          <td>{row.CallibrationValidFromDate}</td>
                          <td>{row.CallibrationValidUptoDate}</td>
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

export default RegisterPUCCUserAdmin;