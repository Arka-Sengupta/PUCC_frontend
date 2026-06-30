import React, { useState } from "react";
import Pagination from "../../../components/common/Pagination"; 
import ApproveMachineAMCByRTOService from "../../../services/menu/Machine/ApproveMachineAMCByRTOServices";
import { useEffect } from "react";
import { getCalibrationRecordsRTO, type CalibrationRecordRTO } from "../../../services/menu/Machine/ApproveMachineAMCByRTOServices";



const ApproveMachineAMCByRTO: React.FC = () => {
    const [Data, setData] = useState<CalibrationRecordRTO[]>([]);
    useEffect(() => {
        getCalibrationRecordsRTO().then(setData);
    }, []);

    
    const [showDocumentList, setShowDocumentList] = useState<boolean>(false);     
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedRecord, setSelectedRecord] = useState<CalibrationRecordRTO | null>(null); 
    const [siteRemark, setSiteRemark] = useState<string>("");

    // Pagination Logic
    const rowsPerPage = 5;
    const lastRowIndex = currentPage * rowsPerPage;
    const firstRowIndex = lastRowIndex - rowsPerPage;
    const currentRows = Data.slice(firstRowIndex, lastRowIndex);
    const totalPage = Math.ceil(Data.length / rowsPerPage);

    const handleCloseModal = () => {
        setSelectedRecord(null);
        setSiteRemark("");
    };
    const handleCloseModal2 = () =>{
        setSelectedRecord(null);
        setSiteRemark("");
    };

    // UPDATED: Now takes the action type and merges the typed remark into the payload
    const handleAction = (actionType: "Approve" | "Reject") => {
        if (selectedRecord) {
            const payload = {
                ...selectedRecord,
                siteRemark: siteRemark, // Inject the state value here
                actionStatus: actionType // Optional: sending the action type to the backend
            };
            
            ApproveMachineAMCByRTOService(payload);
            handleCloseModal(); // Close modal after successful submission
        }
    };

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-4" id="issuePUCcol">
                <strong>Machine AMC Verification</strong>
            </h4>
            <div className="card shadow-sm border-0 mb-4">                
                    <div className="table-responsive p-3">
                        <table className="table table-hover align-middle text-center border">
                            <thead className="table-light align-middle">
                                <tr>
                                    <th>PUC Application Id</th>
                                    <th>PUC Centre Name</th>
                                    <th>Address 1</th>
                                    <th>Application Date</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentRows.length > 0 ? (
                                    currentRows.map((row: CalibrationRecordRTO, index: number) => (
                                        <tr key={index}>
                                            <td>{row.PucApplicationId}</td>
                                            <td>{row.PucCentreName}</td>
                                            <td>{row.Address1}</td>
                                            <td>{row.ApplicationDate}</td>
                                            <td>
                                                <button 
                                                    className="btn btn-sm btn-outline-secondary"
                                                    onClick={() => setSelectedRecord(row)}
                                                >
                                                    Verify Details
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
                        <div className="d-flex justify-content-center pb-3">
                            <Pagination
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                totalPage={totalPage}
                            />
                        </div>
                    )}
                </div>

            {/* DETAILS MODAL */}
            {selectedRecord && (
                <div
                    className="overlay d-flex justify-content-center align-items-center"
                    style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1050 }}
                    onClick={handleCloseModal}
                >
                    <div
                        className="overlay-card card shadow-lg"
                        style={{ width: "90%", maxWidth: "1000px", maxHeight: "90vh", overflowY: "auto" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <strong>{selectedRecord.PucCentreName} --Approve AMC</strong>
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={handleCloseModal}
                            >
                                Close
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="card-body p-4">
                            <table className="table table-bordered table-sm align-middle mb-4">
                                <tbody>
                                    <tr>
                                        <th className="bg-light w-25">PUC Application Id</th>
                                        <td colSpan={3} className="fw-bold">{selectedRecord.PucApplicationId}</td>
                                    </tr>
                                    <tr>
                                        <th colSpan={4} className="bg-secondary text-white text-center">Centre Details</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light w-25">PUCC centre code</th>
                                        <td className="w-25">{selectedRecord.PuCCentreCode}</td>
                                        <th className="bg-light w-25">PUC Centre Name</th>
                                        <td className="w-25">{selectedRecord.PucCentreName}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Applicant Name</th>
                                        <td>{selectedRecord.ApplicantName}</td>
                                        <th className="bg-light">PUC Centre Address</th>
                                        <td>{selectedRecord.Address1}</td>
                                    </tr>

                                    <tr>
                                        <th colSpan={4} className="bg-secondary text-white text-center">Contact Details</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Mobile no</th>
                                        <td>{selectedRecord.MobileNo}</td>
                                        <th className="bg-light">Email id</th>
                                        <td>{selectedRecord.EmailId}</td>
                                    </tr>

                                    <tr>
                                        <th colSpan={4} className="bg-secondary text-white text-center">Existing PUC Centre Validity</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Valid From</th>
                                        <td>{selectedRecord.ValidFrom}</td>
                                        <th className="bg-light">Valid Upto</th>
                                        <td>{selectedRecord.ValidUpto}</td>
                                    </tr>

                                    <tr>
                                        <th colSpan={4} className="bg-secondary text-white text-center">Callibration Details</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Machine Callibration From Date</th>
                                        <td>{selectedRecord.CallibValidFrom}</td>
                                        <th className="bg-light">Machine Callibration To Date</th>
                                        <td>{selectedRecord.CallibValidUpto}</td>
                                    </tr>

                                    <tr>
                                        <th colSpan={4} className="bg-secondary text-white text-center">Machine Details</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Manufacturer Name</th>
                                        <td>{selectedRecord.ManufacturerName}</td>
                                        <th className="bg-light">Model Name</th>
                                        <td>{selectedRecord.ModelName}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Type Approval Certificate Number</th>
                                        <td>{selectedRecord.TypeApprovalCertNo}</td>
                                        <th className="bg-light">Serial Number</th>
                                        <td>{selectedRecord.SerialNumber}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Type Approval Agency Name</th>
                                        <td>{selectedRecord.TypeApprovalAgency}</td>
                                        <th className="bg-light">Type Approval Valid From</th>
                                        <td>{selectedRecord.TypeApprovalValidFrom}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Type Approval Valid Upto</th>
                                        <td>{selectedRecord.TypeApprovalValidUpto}</td>
                                        <th className="bg-light">Manufacturing Year</th>
                                        <td>{selectedRecord.ManufacturingYear}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Lambda Test Capability</th>
                                        <td>{selectedRecord.LambdaTestCapability}</td>
                                        <th className="bg-light"></th>
                                        <td></td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Rectification Details</th>
                                        <td>{selectedRecord.RectificationDetails}</td>
                                        <th className="bg-light">RectificationType approval No</th>
                                        <td>{selectedRecord.RectificationTypeAppNo}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">BS Norms</th>
                                        <td>{selectedRecord.BsNorms}</td>
                                        <th className="bg-light">BS Norms Upto Date</th>
                                        <td>{selectedRecord.BsNormsUptoDate}</td>
                                    </tr>

                                    <tr>
                                        <th colSpan={4} className="bg-secondary text-white text-center">Existing AMC Validity</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">AMC Date</th>
                                        <td>{selectedRecord.ExistingAMCFrom}</td>
                                        <th className="bg-light">AMC Expire Date</th>
                                        <td>{selectedRecord.ExistingAMCTo}</td>
                                    </tr>

                                    <tr>
                                        <th colSpan={4} className="bg-secondary text-white text-center">New AMC Details</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">AMC Date</th>
                                        <td>{selectedRecord.NewAMCFrom}</td>
                                        <th className="bg-light">AMC Expiry Date</th>
                                        <td>{selectedRecord.NewAMCTo}</td>
                                    </tr>

                                    {/* Section: Remarks */}
                                    <tr>
                                        <th className="bg-light align-middle">Site Verification Remark</th>
                                        <td colSpan={3}>
                                            <textarea
                                                className="form-control"
                                                rows={2}
                                                maxLength={150}
                                                value={siteRemark}
                                                onChange={(e) => setSiteRemark(e.target.value)}
                                            ></textarea>
                                            <small className="text-muted text-end d-block mt-1">
                                                {150 - siteRemark.length} characters remaining.
                                            </small>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>

                            {/* Modal Actions */}
                            <div className="d-flex justify-content-center gap-3 pb-2">
                                <button
                                className="btn btn-outline-secondary px-4"
                                onClick={()=>showDocumentList}
                                >
                                    View Document
                                </button>
                                {/* UPDATED: Pass "Approve" to handleAction */}
                                <button 
                                    className="btn btn-outline-success px-4"
                                    onClick={() => handleAction("Approve")}
                                >
                                    Approve
                                </button>
                                {/* UPDATED: Pass "Reject" to handleAction */}
                                <button 
                                    className="btn btn-outline-danger px-4"
                                    onClick={() => handleAction("Reject")}
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
                {/* 2nd modal */}
                {showDocumentList && (
                <div
                    className="overlay d-flex justify-content-center align-items-center"
                    style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1060 }}
                    onClick={handleCloseModal2}
                >
                    <div
                        className="overlay-card bg-white shadow-lg border rounded"
                        style={{ width: "90%", maxWidth: "700px", maxHeight: "90vh", overflowY: "auto" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="card-header d-flex justify-content-between align-items-center bg-light border-bottom p-3">
                            <strong className="fs-5">Document Viewer</strong>
                            <button className="btn btn-sm btn-danger" onClick={handleCloseModal2}>Close</button>
                        </div>
                        <div className="card-body p-3 text-center">
                            <h5 className="mb-3">Documents for {selectedRecord?.ApplicantName}</h5>
                            <div className="border p-3" style={{ minHeight: "300px", overflowY: "auto" }}>
                                <table className="table table-bordered table-sm align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Document Type</th>
                                            <th>Created At</th>
                                            <th>File</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ApproveMachineAMCByRTO;