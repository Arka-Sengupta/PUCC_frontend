import React, { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import ApproveWorkPlaceChangeService from "../../../services/menu/PUCC_center/ApproveWorkPlaceChangeService";
interface AddressInfo {
    address1: string;
    address2: string;
    pin: string;
}

interface WorkPlaceChangeUserRecord {
    ApplicationNumber: string;
    PucCentreCode: string;
    PucCentreName: string;
    ApplicationPurpose:string;
    RequestDate: string;
    PuccApprovalStatus: string;
    
    // Detailed Modal Info
    ApplicantName: string;
    OldAddress: AddressInfo;
    NewAddress: AddressInfo;
    mobno: string;
    email: string;
    district:string;
    
}

const ApproveWorkChange: React.FC = () => {

    const Data: WorkPlaceChangeUserRecord[] = [
        {
            ApplicationNumber: "WB240101U0000012",
            PucCentreCode: "WB0310244",
            PucCentreName: "CONTAI EMISSION TESTING",
            ApplicationPurpose: "Work Place Change",
            RequestDate: "2024-01-01 10:30:00",
            PuccApprovalStatus: "Approved",
            ApplicantName: "RAMESH DAS",
            OldAddress: {
                address1: "ABC DEF",
                address2: "GHI JKL",
                pin: "700126"
            },
            NewAddress: {
                address1: "ABC DEF",
                address2: "GHI JKL",
                pin: "700126"
            },
            mobno: "9999999999",
            email: "abc@mail.com",
            district:"N. 24 Pgs"
        },
        {
            ApplicationNumber: "WB240101U0000013",
            PucCentreCode: "WB0310245",
            PucCentreName: "CONTAI EMISSION TESTING",
            ApplicationPurpose: "Work Place Change",
            RequestDate: "2024-01-01 10:30:00",
            PuccApprovalStatus: "Approved",
            ApplicantName: "DEBAL DAS",
            OldAddress: {
                address1: "ABC DEF",
                address2: "GHI JKL",
                pin: "700126"
            },
            NewAddress: {
                address1: "ABC DEF",
                address2: "GHI JKL",
                pin: "700126"
            },
            mobno: "8888888888",
            email: "xyz@mail.com",
            district:"Hoogly"
        }
    ];

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedRecord, setSelectedRecord] = useState<WorkPlaceChangeUserRecord | null>(null);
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
        ApproveWorkPlaceChangeService(selectedRecord,approvalRemark)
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
                                        Application Purpose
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
                                    currentRows.map((row: WorkPlaceChangeUserRecord, index: number) => (
                                        <tr key={index}>
                                            <td>{row.ApplicationNumber}</td>
                                            <td>{row.PucCentreCode}</td>
                                            <td>{row.PucCentreName}</td>
                                            <td>{row.ApplicationPurpose}</td>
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

                                        {/* Existing PUC Center Details*/}
                                        <tr>
                                            <th colSpan={8} className="bg-secondary text-white text-center py-2">Existing PUC Center Details</th>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">Address 1</th>
                                            <td colSpan={2}>{selectedRecord.OldAddress.address1}</td>
                                            <th className="bg-light">Address 2</th>
                                            <td>{selectedRecord.OldAddress.address2}</td>
                                            <th className="bg-light">PIN Code</th>
                                            <td>{selectedRecord.OldAddress.pin}</td>
                                        </tr>
                                        {/* Permanent Address Details */}
                                        <tr>
                                            <th colSpan={8} className="bg-secondary text-white text-center py-2">Permanent Address</th>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">Address 1</th>
                                            <td colSpan={2}>{selectedRecord.OldAddress.address1}</td>
                                            <th className="bg-light">Address 2</th>
                                            <td>{selectedRecord.OldAddress.address2}</td>
                                            <th className="bg-light">PIN Code</th>
                                            <td>{selectedRecord.OldAddress.pin}</td>
                                        </tr>

                                        {/* Contact Details */}
                                        <tr>
                                            <th colSpan={8} className="bg-secondary text-white text-center py-2">Contact Details</th>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">Mobile Number</th>
                                            <td colSpan={2}>{selectedRecord.mobno}</td>
                                            <th className="bg-light">Email ID</th>
                                            <td>{selectedRecord.email}</td>
                                        </tr>

                                        {/* New PUC Center Details */}
                                        <tr>
                                            <th colSpan={8} className="bg-secondary text-white text-center py-2">New PUCC Center Address</th>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light">Address 1</th>
                                            <td colSpan={2}>{selectedRecord.NewAddress.address1}</td>
                                            <th className="bg-light">Address 2</th>
                                            <td>{selectedRecord.NewAddress.address2}</td>
                                            <th className="bg-light">PIN Code</th>
                                            <td>{selectedRecord.NewAddress.pin}</td>
                                        </tr>
                                        <tr>
                                            <th className="bg-light" style={{width: '16.6%'}}>District</th>
                                            <td style={{width: '16.6%'}}>{selectedRecord.district}</td>
                                        </tr>

                                        {/* Remarks */}
                                        <tr>
                                            <th colSpan={2} className="bg-light text-center py-4">Work Place Change Address Remark by PUC User</th>
                                            <td colSpan={8} className="p-2">
                                                <textarea
                                                    className="form-control bg-white"
                                                    rows={2}
                                                    value="PUC User Remark"
                                                    onChange={(e)=>setsurrenderPucUserRemark(e.target.value)}
                                                    disabled
                                                ></textarea>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light text-center py-4">Site Verification Remark</th>
                                            <td colSpan={8} className="p-2">
                                                <textarea
                                                    className="form-control bg-white"
                                                    rows={2}
                                                    value="Site Verification Remark"
                                                    disabled
                                                    onChange={(e)=>setsurrenderPucCenterSiteVerifierRemark(e.target.value)}
                                                ></textarea>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light text-center py-3">Surrender PUC Centre Approval Remark</th>
                                            <td colSpan={8} className="p-2">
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
                                <button className="btn btn-outline-secondary btn-sm"
                                onClick={()=>handleAction()}
                                >
                                    View PCB Verified Document
                                </button>
                                <button className="btn btn-outline-secondary btn-sm"
                                onClick={()=>handleAction()}
                                >
                                    View Site Verified Document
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

export default ApproveWorkChange;