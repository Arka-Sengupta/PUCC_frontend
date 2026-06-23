import { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import VahanDataCorrectionApprovalService from "../../../services/menu/RTO/VahanDataCorrectionApprovalService";

interface VahanDataType {
    RegdNo:string;
    ReqType:string;
    ReqDate:string;
    stateCode:string;
    StateName:string;
    OfficeCode:string;
    OfficeName:string;
    ReqCenterCode:string;
    ReqCenterStateCode:string;
    ReqCenterOfficeCode:string;
}
const VahanDataCorrectionApproval:React.FC = () =>{
    const Data: VahanDataType[] = [
    {
        RegdNo: "WB1234",
        ReqType: "Vehicle Norms",
        ReqDate: "01/01/2026",
        stateCode: "WB",
        StateName: "West Bengal",
        OfficeCode: "4",
        OfficeName: "Kolkata RTO",
        ReqCenterCode: "CG0101",
        ReqCenterStateCode: "CG",
        ReqCenterOfficeCode: "11" 
    },
    {
        RegdNo: "MH02AB5678",
        ReqType: "Transfer of Ownership",
        ReqDate: "15/02/2026",
        stateCode: "MH",
        StateName: "Maharashtra",
        OfficeCode: "2",
        OfficeName: "Andheri RTO",
        ReqCenterCode: "MH0201",
        ReqCenterStateCode: "MH",
        ReqCenterOfficeCode: "2"
    },
    {
        RegdNo: "DL01CD9012",
        ReqType: "Vehicle Norms",
        ReqDate: "10/03/2026",
        stateCode: "DL",
        StateName: "Delhi",
        OfficeCode: "1",
        OfficeName: "Mall Road RTO",
        ReqCenterCode: "DL0105",
        ReqCenterStateCode: "DL",
        ReqCenterOfficeCode: "1"
    },
    {
        RegdNo: "KA03EF3456",
        ReqType: "Transfer of Ownership",
        ReqDate: "22/04/2026",
        stateCode: "KA",
        StateName: "Karnataka",
        OfficeCode: "3",
        OfficeName: "Kasturinagar RTO",
        ReqCenterCode: "KA0302",
        ReqCenterStateCode: "KA",
        ReqCenterOfficeCode: "3"
    },
    {
        RegdNo: "TN09GH7890",
        ReqType: "Vehicle Norms",
        ReqDate: "05/05/2026",
        stateCode: "TN",
        StateName: "Tamil Nadu",
        OfficeCode: "9",
        OfficeName: "Chennai West RTO",
        ReqCenterCode: "TN0910",
        ReqCenterStateCode: "TN",
        ReqCenterOfficeCode: "9"
    },
    {
        RegdNo: "GJ01IJ1234",
        ReqType: "Vehicle Norms",
        ReqDate: "18/06/2026",
        stateCode: "GJ",
        StateName: "Gujarat",
        OfficeCode: "1",
        OfficeName: "Ahmedabad RTO",
        ReqCenterCode: "GJ0104",
        ReqCenterStateCode: "GJ",
        ReqCenterOfficeCode: "1"
    },
    {
        RegdNo: "UP32KL5678",
        ReqType: "Transfer of Ownership",
        ReqDate: "30/07/2026",
        stateCode: "UP",
        StateName: "Uttar Pradesh",
        OfficeCode: "32",
        OfficeName: "Lucknow RTO",
        ReqCenterCode: "UP3208",
        ReqCenterStateCode: "UP",
        ReqCenterOfficeCode: "32"
    }
];
const [currentPage, setCurrentPage] = useState<number>(1);
const [selectedCenter, setSelectedCenter] = useState<VahanDataType | null>(null);
const rowsPerPage = 5;
const lastRowIndex = currentPage * rowsPerPage;
const firstRowIndex = lastRowIndex - rowsPerPage;
const currentRows = Data.slice(firstRowIndex, lastRowIndex);
const totalPage = Math.ceil(Data.length / rowsPerPage);
 const handleCloseModal1 = () => {
        setSelectedCenter(null);
 };
 const handleApprove = () =>{
    alert("Approved");
    VahanDataCorrectionApprovalService(selectedCenter);
 }
 const handleReject = () =>{
    alert("Rejected");
    VahanDataCorrectionApprovalService(selectedCenter);
 }
    return(
        <div className="container" id="card_comp">
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <h4 id="issuePUCcol" className="mb-4">
                    <strong>Approve Vahan Data Correction</strong>
                </h4>
                <div className="row justify-content-center">
                    <div className="col-md-12">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle text-center border">
                                <thead className="table-light align-middle">
                                    <tr>
                                        <th>Regd. No.</th>
                                        <th>Request Type</th>
                                        <th>Request Date</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentRows.length > 0 ? (
                                        currentRows.map((row: VahanDataType, index: number) => (
                                            <tr key={index}>
                                                <td>
                                                    <span className="d-block fw-bold">{row.RegdNo}</span>
                                                </td>
                                                <td>{row.ReqType}</td>
                                                <td>{row.ReqDate}</td>
                                                <td>
                                                    <button 
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() => setSelectedCenter(row)}
                                                    >
                                                        View Details
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="text-muted py-4">No Records Found</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        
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
            {selectedCenter&&(
                <div
                    className="overlay d-flex justify-content-center align-items-center"
                    style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
                    onClick={handleCloseModal1}
                >
                    <div
                        className="overlay-card card shadow-lg"
                        style={{ width: "90%", maxWidth: "600px", maxHeight: "90vh", overflowY: "auto" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <strong>{selectedCenter.ReqType}</strong>
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={handleCloseModal1}
                            >
                                Close
                            </button>
                        </div>
                        <div className="card-body">
                            <div className="mb-4 d-flex flex-row align-items-center gap-3">
                                <strong className="text-muted">Request Type:</strong>
                                <h4 className="text-primary mt-1">
                                    {selectedCenter.ReqType}
                                </h4>
                            </div>
                            <table className="table table-bordered table-sm mb-4">
                                <tbody>
                                    <tr>
                                        <th className="bg-light w-50">Registration No.</th>
                                        <td>{selectedCenter.RegdNo}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">State Code</th>
                                        <td>{selectedCenter.stateCode}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">State Name</th>
                                        <td>{selectedCenter.StateName}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Office Code</th>
                                        <td>{selectedCenter.OfficeCode}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Office Name</th>
                                        <td>{selectedCenter.OfficeName}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Request Date</th>
                                        <td>{selectedCenter.ReqDate}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Request Center Code</th>
                                        <td>{selectedCenter.ReqCenterCode}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Request Center State Code</th>
                                        <td>{selectedCenter.ReqCenterStateCode}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Request Center Office Code</th>
                                        <td>{selectedCenter.ReqCenterOfficeCode}</td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="d-flex flex-row justify-content-center text-center gap-2">
                                <button
                                className="btn btn-sm btn-outline-secondary"
                                onClick={handleApprove}
                                >
                                    Approve
                                </button>
                                <button
                                className="btn btn-sm btn-outline-secondary"
                                onClick={handleReject}
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
export default VahanDataCorrectionApproval;