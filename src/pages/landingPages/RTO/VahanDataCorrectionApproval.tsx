import { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import VahanDataCorrectionApprovalService from "../../../services/menu/RTO/VahanDataCorrectionApprovalService";
import { useEffect } from "react";
import { getVahanDataCorrectionRecords, type VahanDataType } from "../../../services/menu/RTO/VahanDataCorrectionApprovalService";


const VahanDataCorrectionApproval:React.FC = () =>{
    const [Data, setData] = useState<VahanDataType[]>([]);
    useEffect(() => {
        getVahanDataCorrectionRecords().then(setData);
    }, []);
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