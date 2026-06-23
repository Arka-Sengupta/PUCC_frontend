import React, { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import TransferOfOwnershipApprovalService from "../../../services/menu/Common/TransferOfOwnershipApprovalService";
interface ContactInfo {
    MobileNumber: string;
    OfficeNumber: string;
    ApplicantMobileNumber: string;
    EmailId: string;
}

interface SurrenderUserRecord {
    ApplicationNumber: string;
    PucCentreCode: string;
    PucCentreName: string;
    Address1: string;
    RequestDate: string;
    PuccApprovalStatus: string;
    
    // Detailed Modal Info
    ApplicantName: string;
    NewApplicantName: string;
    OldContact: ContactInfo;
    NewContact: ContactInfo;
    Address2: string;
    PinCode: string;
    
}

const TransferOfOwnershipApproval: React.FC = () => {

    const Data: SurrenderUserRecord[] = [
        {
            ApplicationNumber: "WB240101U0000012",
            PucCentreCode: "WB0310244",
            PucCentreName: "CONTAI EMISSION TESTING",
            Address1: "CONTAI BYPASS",
            RequestDate: "2024-01-01 10:30:00",
            PuccApprovalStatus: "Pending",
            ApplicantName: "RAMESH DAS",
            NewApplicantName: "SURESH DAS",
            OldContact: {
                MobileNumber: "9876543210",
                OfficeNumber: "03220-255444",
                ApplicantMobileNumber: "9876543210",
                EmailId: "ramesh.contai@gmail.com"
            },
            NewContact: {
                MobileNumber: "9123456789",
                OfficeNumber: "03220-255445",
                ApplicantMobileNumber: "9123456789",
                EmailId: "suresh.contai@gmail.com"
            },
            Address2: "WARD NO 5",
            PinCode: "721401",
        },
        {
            ApplicationNumber: "WB240215U0000008",
            PucCentreCode: "WB0310199",
            PucCentreName: "DIGHA AUTO CHECK",
            Address1: "NEW DIGHA SEA BEACH ROAD",
            RequestDate: "2024-02-15 14:45:22",
            PuccApprovalStatus: "Pending",
            ApplicantName: "AMIT BOSE",
            NewApplicantName: "BIKASH ROY",
            OldContact: {
                MobileNumber: "9933001122",
                OfficeNumber: "03220-266111",
                ApplicantMobileNumber: "9933001122",
                EmailId: "amit.digha@yahoo.com"
            },
            NewContact: {
                MobileNumber: "8844002233",
                OfficeNumber: "03220-266222",
                ApplicantMobileNumber: "8844002233",
                EmailId: "bikash.roy99@gmail.com"
            },
            Address2: "NEAR STATION",
            PinCode: "721428"
        }
    ];

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedRecord, setSelectedRecord] = useState<SurrenderUserRecord | null>(null);
    const [approvalRemark, setApprovalRemark] = useState<string>("");
    const [surrenderPucUserRemark, setsurrenderPucUserRemark] = useState<string>("");
    const [surrenderPucCenterSiteVerifierRemark, setsurrenderPucCenterSiteVerifierRemark] = useState<string>("");

    // Pagination Logic
    const rowsPerPage = 5;
    const lastRowIndex = currentPage * rowsPerPage;
    const firstRowIndex = lastRowIndex - rowsPerPage;
    const currentRows = Data.slice(firstRowIndex, lastRowIndex);
    const totalPage = Math.ceil(Data.length / rowsPerPage);

    const handleCloseModal = () => {
        setSelectedRecord(null);
        setApprovalRemark("");
        setsurrenderPucUserRemark("");
        setsurrenderPucCenterSiteVerifierRemark("");
    };

    const handleAction = () => {
        TransferOfOwnershipApprovalService(selectedRecord,approvalRemark,surrenderPucUserRemark,surrenderPucCenterSiteVerifierRemark)
        handleCloseModal();
    };

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-3 ms-2" id="issuePUCcol">
                <strong>Pending PUC user list with state West Bengal and Office CONTAI ARTO</strong>
            </h4>
            
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="p-0 border rounded-3">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle text-center mb-0">
                            <thead className="table-light align-middle">
                                <tr>
                                    <th>
                                        Application Number 
                                    </th>
                                    <th>
                                        PUC Centre Code 
                                    </th>
                                    <th>
                                        PUC Centre Name 
                                    </th>
                                    <th>
                                        Address 1 
                                    </th>
                                    <th>
                                        Request Date 
                                    </th>
                                    <th>Pucc Approval Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentRows.length > 0 ? (
                                    currentRows.map((row: SurrenderUserRecord, index: number) => (
                                        <tr key={index}>
                                            <td>{row.ApplicationNumber}</td>
                                            <td>{row.PucCentreCode}</td>
                                            <td>{row.PucCentreName}</td>
                                            <td>{row.Address1}</td>
                                            <td>{row.RequestDate}</td>
                                            <td>{row.PuccApprovalStatus}</td>
                                            <td className="text-center">
                                                {/* Replaced bottom "View" button with an action column button */}
                                                <button 
                                                    className="btn btn-sm btn-outline-secondary text-nowrap"
                                                    onClick={() => setSelectedRecord(row)}
                                                >
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="text-start fw-bold py-4 ps-4">No records found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    
                    {totalPage > 0 && (
                        <div className="d-flex justify-content-center p-3 bg-light border-top rounded-bottom">
                            <Pagination
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                totalPage={totalPage}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* DETAILS MODAL */}
            {selectedRecord && (
                <div
                    className="overlay d-flex justify-content-center align-items-center"
                    style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0, 0, 0, 0.6)", zIndex: 1050 }}
                    onClick={handleCloseModal}
                >
                    <div
                        className="overlay-card card shadow-lg"
                        style={{ width: "95%", maxWidth: "1100px", maxHeight: "95vh", overflowY: "auto", borderRadius: "8px" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="card-header  d-flex justify-content-between align-items-center">
                            <strong className="fs-5">{selectedRecord.ApplicationNumber}</strong>
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={handleCloseModal}
                            >close</button>
                        </div>

                        {/* Modal Body */}
                        <div className="card-body p-3">
                            <div className="table-responsive">
                                {/* 6-column grid table to accommodate Address row and dense pairs */}
                                <table className="table table-bordered table-sm align-middle text-start mb-0" style={{ fontSize: "0.95rem" }}>
                                    <tbody>
                                        {/* Basic Info */}
                                        <tr>
                                            <th colSpan={2} className="bg-light" style={{width: '33%'}}>PUC Application Id</th>
                                            <td colSpan={2} style={{width: '33%'}}>{selectedRecord.ApplicationNumber}</td>
                                            <th className="bg-light" style={{width: '17%'}}>PUCC centre code</th>
                                            <td style={{width: '17%'}}>{selectedRecord.PucCentreCode}</td>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">PUC Centre Name</th>
                                            <td colSpan={4}>{selectedRecord.PucCentreName}</td>
                                        </tr>

                                        {/* Authorised Person Details */}
                                        <tr>
                                            <th colSpan={6} className="bg-secondary text-white text-center py-2">Authorised Person Details</th>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">Applicant Name</th>
                                            <td colSpan={2}>{selectedRecord.ApplicantName}</td>
                                            <th className="bg-light">New Applicant Name</th>
                                            <td>{selectedRecord.NewApplicantName}</td>
                                        </tr>

                                        {/* Contact Details */}
                                        <tr>
                                            <th colSpan={6} className="bg-secondary text-white text-center py-2">Contact Details</th>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">Old Mobile Number</th>
                                            <td colSpan={2}>{selectedRecord.OldContact.MobileNumber}</td>
                                            <th className="bg-light">New Mobile Number</th>
                                            <td>{selectedRecord.NewContact.MobileNumber}</td>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">Old Office Number</th>
                                            <td colSpan={2}>{selectedRecord.OldContact.OfficeNumber}</td>
                                            <th className="bg-light">New office number</th>
                                            <td>{selectedRecord.NewContact.OfficeNumber}</td>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">Old Applicant Mobile Number</th>
                                            <td colSpan={2}>{selectedRecord.OldContact.ApplicantMobileNumber}</td>
                                            <th className="bg-light">New Applicant Mobile Number</th>
                                            <td>{selectedRecord.NewContact.ApplicantMobileNumber}</td>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">old email Id</th>
                                            <td colSpan={2}>{selectedRecord.OldContact.EmailId}</td>
                                            <th className="bg-light">new email Id</th>
                                            <td>{selectedRecord.NewContact.EmailId}</td>
                                        </tr>

                                        {/* Address Details */}
                                        <tr>
                                            <th colSpan={6} className="bg-secondary text-white text-center py-2">Address</th>
                                        </tr>
                                        <tr>
                                            <th className="bg-light" style={{width: '16.6%'}}>Address 1</th>
                                            <td style={{width: '16.6%'}}>{selectedRecord.Address1}</td>
                                            <th className="bg-light" style={{width: '16.6%'}}>Address 2</th>
                                            <td style={{width: '16.6%'}}>{selectedRecord.Address2}</td>
                                            <th className="bg-light" style={{width: '16.6%'}}>Pin Code</th>
                                            <td style={{width: '16.6%'}}>{selectedRecord.PinCode}</td>
                                        </tr>

                                        {/* Remarks */}
                                        <tr>
                                            <th colSpan={2} className="bg-light text-center py-4">Surrender PUC Centre User Remark</th>
                                            <td colSpan={4} className="p-2">
                                                <textarea
                                                    className="form-control bg-white"
                                                    rows={2}
                                                    value="PUC User Remark"
                                                    disabled
                                                    onChange={(e)=>setsurrenderPucUserRemark(e.target.value)}
                                                ></textarea>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light text-center py-4">Surrender PUC Centre Site Verifier Remark</th>
                                            <td colSpan={4} className="p-2">
                                                <textarea
                                                    className="form-control bg-white"
                                                    rows={2}
                                                    value="Site Verifier Remark"
                                                    disabled
                                                    onChange={(e)=>setsurrenderPucCenterSiteVerifierRemark(e.target.value)}
                                                ></textarea>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light text-center py-3">Surrender PUC Centre Approval Remark</th>
                                            <td colSpan={4} className="p-2">
                                                <textarea
                                                    className="form-control"
                                                    rows={2}
                                                    maxLength={250}
                                                    value={approvalRemark}
                                                    onChange={(e) => setApprovalRemark(e.target.value)}
                                                ></textarea>
                                                <small className="text-muted d-block mt-1 text-end">
                                                    {250 - approvalRemark.length} characters remaining.
                                                </small>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            {/* Actions */}
                            <div className="d-flex justify-content-center gap-3 mt-4 mb-2">
                                <button className="btn btn-outline-secondary btn-sm"
                                onClick={()=>handleAction()}>
                                    View Document
                                </button>
                                <button className="btn btn-outline-secondary btn-sm"
                                onClick={()=>handleAction()}
                                >
                                    Machine Details
                                </button>
                            </div>
                            <div className="d-flex justify-content-center gap-3 mb-3">
                                <button 
                                    className="btn btn-outline-secondary btn-sm"
                                    onClick={() => handleAction()}
                                >
                                    Approve User
                                </button>
                                <button 
                                    className="btn btn-outline-secondary btn-sm"
                                    onClick={() => handleAction()}
                                >
                                    Reject User
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TransferOfOwnershipApproval;