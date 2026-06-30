import React, { useState } from "react";
import Pagination from "../../../../components/common/Pagination";

interface RenewalStatusRecord {
    ApplicationId: string;
    PuccCentreCode: string;
    AuthorisedName: string;
    ApplicationDate: string;
    Status: string;
    DocumentUploadStatus: string;
    SiteVerificationStatus: string;
    VerificationStatus: string;
    CertificateFeesPaymentStatus: string;
    FinalApprovalStatus: string;
}

const PucCenterRenewalStatusReportAdmin: React.FC = () => {
    const Data: RenewalStatusRecord[] = [
        {
            ApplicationId: "WB230224U0000006",
            PuccCentreCode: "WB0310315",
            AuthorisedName: "TEST",
            ApplicationDate: "2023-02-24",
            Status: "A",
            DocumentUploadStatus: "Approve",
            SiteVerificationStatus: "Approve",
            VerificationStatus: "Approve",
            CertificateFeesPaymentStatus: "Success Amount Is Rs.1040",
            FinalApprovalStatus: "Approved"
        }
    ];

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedRecord, setSelectedRecord] = useState<RenewalStatusRecord | null>(null);

    // Pagination Logic
    const rowsPerPage = 5;
    const lastRowIndex = currentPage * rowsPerPage;
    const firstRowIndex = lastRowIndex - rowsPerPage;
    const currentRows = Data.slice(firstRowIndex, lastRowIndex);
    const totalPage = Math.ceil(Data.length / rowsPerPage);

    const handleCloseModal = () => {
        setSelectedRecord(null);
    };

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-3 ms-2" id="issuePUCcol">
                <strong>Puc Center Renewal Status Report</strong>
            </h4>
            
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                {/* Filters Section */}
                <div className="row mb-4 align-items-center">
                    <div className="col-md-6 mb-3 mb-md-0">
                        <div className="d-flex align-items-center gap-3">
                            <label className="form-label fw-semibold mb-0" style={{ minWidth: "100px" }}>Status</label>
                            <select className="form-select">
                                <option value="All">All</option>
                                <option value="Approved">Approved</option>
                                <option value="Pending">Pending</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="row mb-4 align-items-center">
                    <div className="col-md-6">
                        <div className="d-flex align-items-center gap-3">
                            <label className="form-label fw-semibold mb-0" style={{ minWidth: "100px" }}>CentreCode</label>
                            <select className="form-select">
                                <option value="">Select PUC Center Code</option>
                                <option value="WB0310315">WB0310315</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="p-0 border rounded-3">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle text-center mb-0">
                            <thead className="table-light align-middle">
                                <tr>
                                    <th>Application Id</th>
                                    <th>
                                        PUCC Centre Code
                                    </th>
                                    <th>Authorised Name</th>
                                    <th>Application Date</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentRows.length > 0 ? (
                                    currentRows.map((row: RenewalStatusRecord, index: number) => (
                                        <tr key={index}>
                                            <td>{row.ApplicationId}</td>
                                            <td>{row.PuccCentreCode}</td>
                                            <td>{row.AuthorisedName}</td>
                                            <td>{row.ApplicationDate}</td>
                                            <td>{row.Status}</td>
                                            <td className="text-center">
                                                <button 
                                                    className="btn btn-sm btn-outline-secondary text-nowrap"
                                                    onClick={() => setSelectedRecord(row)}
                                                >
                                                    View Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="text-center text-muted py-4">No Records Found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    
                    {totalPage > 0 && (
                        <div className="d-flex justify-content-center p-3 bg-light border-top">
                            <Pagination
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                totalPage={totalPage}
                            />
                        </div>
                    )}
                </div>
                {/* INNER MODAL */}
                {selectedRecord && (
                <div
                >
                    <div
                    >
                        {/* Modal Body */}
                        <div className="card-body p-4">
                            <div className="table-responsive">
                                <table className="table table-bordered table-sm align-middle text-start mb-0" style={{ fontSize: "0.95rem" }}>
                                    <tbody>
                                        <tr>
                                            <th className="bg-light w-25 py-2">PUCC Centre Code</th>
                                            <td className="w-25 fw-bold">{selectedRecord.PuccCentreCode}</td>
                                            <th className="bg-light w-25 py-2">PUCC Centre Name</th>
                                            <td className="w-25 fw-bold">{selectedRecord.AuthorisedName}</td>
                                        </tr>
                                        <tr>
                                            <th className="bg-light py-2">Renewal Application ID</th>
                                            <td colSpan={3} className="fw-bold">{selectedRecord.ApplicationId}</td>
                                        </tr>
                                        <tr>
                                            <th className="bg-light py-2">Document Upload Status</th>
                                            <td colSpan={3}>{selectedRecord.DocumentUploadStatus}</td>
                                        </tr>
                                        <tr>
                                            <th className="bg-light py-2">Site Verification Status</th>
                                            <td colSpan={3}>{selectedRecord.SiteVerificationStatus}</td>
                                        </tr>
                                        <tr>
                                            <th className="bg-light py-2">Verification Status</th>
                                            <td colSpan={3}>{selectedRecord.VerificationStatus}</td>
                                        </tr>
                                        <tr>
                                            <th className="bg-light py-2">Certificate Fees Payment Status</th>
                                            <td colSpan={3}>{selectedRecord.CertificateFeesPaymentStatus}</td>
                                        </tr>
                                        <tr>
                                            <th className="bg-light py-2">Final Approval Status</th>
                                            <td colSpan={3}>{selectedRecord.FinalApprovalStatus}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            {/* Modal Close Action */}
                            <div className="d-flex justify-content-center mt-4">
                                <button 
                                    className="btn btn-outline-secondary px-5"
                                    onClick={handleCloseModal}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            </div>            
        </div>
    );
};

export default PucCenterRenewalStatusReportAdmin;