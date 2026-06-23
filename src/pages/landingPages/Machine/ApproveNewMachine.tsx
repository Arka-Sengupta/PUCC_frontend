import React, { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import ApproveNewMachineService from "../../../services/menu/Machine/ApproveNewMachineService";

interface MachineApprovalRecord {
    CenterCode: string;
    ApplicationId: string;
    PuccCentreName: string;
    ApplicantName: string;
    PucCenterApplicationType: string;
    UserName: string;
    Address1: string;
    Address2: string;
    PinCode: string;
    MobileNo: string;
    EmailId: string;
    RequestDate: string;
    SiteVerificationRemark: string;
}

const mockData: MachineApprovalRecord[] = [
    {
        CenterCode: "WB0310388",
        ApplicationId: "WB231226U0000004",
        PuccCentreName: "UUFNDR",
        Address1: "UHIUFGUFGINF",
        RequestDate: "26-Dec-2023 18:33",
        ApplicantName: "USDHGDHRUHG",
        PucCenterApplicationType: "New",
        UserName: "NIC@0009",
        Address2: "FGUFBNFIUGN",
        PinCode: "515161",
        MobileNo: "7022859957",
        EmailId: "ygyvhxd@gmail.com",
        SiteVerificationRemark: '<SCRIPT>alert("Hello");</SCRIPT>'
    },
    {
        CenterCode: "WB0310155",
        ApplicationId: "WB230105U0000001",
        PuccCentreName: "NIC TEST FOR ADDRESS CHANGE..",
        Address1: "PVD",
        RequestDate: "05-Jan-2023 14:31",
        ApplicantName: "TEST APPLICANT",
        PucCenterApplicationType: "New",
        UserName: "NIC@0010",
        Address2: "TEST ADD 2",
        PinCode: "700001",
        MobileNo: "9999999999",
        EmailId: "test@gmail.com",
        SiteVerificationRemark: ''
    }
];



const ApproveNewMachine: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedRecord, setSelectedRecord] = useState<MachineApprovalRecord | null>(null);

    // Pagination Logic
    const rowsPerPage = 5;
    const lastRowIndex = currentPage * rowsPerPage;
    const firstRowIndex = lastRowIndex - rowsPerPage;
    const currentRows = mockData.slice(firstRowIndex, lastRowIndex);
    const totalPage = Math.ceil(mockData.length / rowsPerPage);

    const handleCloseModal = () => {
        setSelectedRecord(null);
    };
    const handleSubmit = () =>{
    ApproveNewMachineService(selectedRecord)
    handleCloseModal()
}
    return (
        <div className="container mt-4" id="card_comp">
            {/* Header */}
            <h4 id="issuePUCcol">
                <strong>Approve New Machine</strong>
            </h4>
            
            <div className="bg-white p-4 rounded-bottom shadow-sm border mb-4">
                {/* Approval Status Filter */}
                <div className="row mb-4">
                    <div className="col-md-12">
                        <label className="form-label mb-1">PUC User Approval Status</label>
                        <select className="form-select">
                            <option value="Approved">Approved</option>
                            <option value="Pending">Pending</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                </div>

                <div className="p-0 border">
                    {/* Table Header / Banner */}
        
                    <div className="table-responsive">
                        <table className="table table-bordered align-middle text-start mb-0">
                            <thead className="align-middle">
                                <tr className="text-center">
                                    <th>Pucc Centre Code</th>
                                    <th>Application Id </th>
                                    <th>Pucc Authorised Name </th>
                                    <th>Pucc Addresss</th>
                                    <th>Request Date </th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentRows.length > 0 ? (
                                    currentRows.map((row: MachineApprovalRecord, index: number) => (
                                        <tr 
                                            key={index} 
                                            className={index % 2 === 1 ? "bg-light" : ""}
                                        >
                                            <td>{row.CenterCode}</td>
                                            <td>{row.ApplicationId}</td>
                                            <td>{row.PuccCentreName}</td>
                                            <td>{row.Address1}</td>
                                            <td>{row.RequestDate}</td>
                                            <td className="text-center">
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
                                        <td colSpan={6} className="text-center text-muted py-4">No Records Found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    
    
                </div>
                {/*  Pagination */}
                    {totalPage > 0 && (
                        <div className="d-flex justify-content-center mt-4">
                            <Pagination
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                totalPage={totalPage}
                            />
                        </div>
                    )}
            </div>

            {/* MODAL */}
            {selectedRecord && (
                <div
                    className="overlay d-flex justify-content-center align-items-center"
                    style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0, 0, 0, 0.4)", zIndex: 1050 }}
                    onClick={handleCloseModal}
                >
                    <div
                        className="overlay-card card shadow-lg"
                        style={{ width: "95%", maxWidth: "800px", maxHeight: "95vh", overflowY: "auto", borderRadius: "0" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="card-header d-flex justify-content-between align-items-center py-2 rounded-0">
                            <strong className="fs-6 fw-normal">{selectedRecord.PuccCentreName}</strong>
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={handleCloseModal}
                            >
                                close
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="card-body p-2 border-top-0 border-bottom-0">
                            <table className="table table-bordered bg-white mb-0 text-start align-middle" style={{ fontSize: "0.95rem" }}>
                                <tbody>
                                    <tr>
                                        <th className="fw-normal ps-2">PUC Application Id</th>
                                        <td colSpan={2} className="fw-bold">{selectedRecord.ApplicationId}</td>
                                        <th className="fw-normal ps-2">Center Code</th>
                                        <td colSpan={2} className="fw-bold">{selectedRecord.CenterCode}</td>
                                    </tr>
                                    <tr>
                                        <th className="fw-normal ps-2">PUC Centre Name</th>
                                        <td colSpan={2}>{selectedRecord.PuccCentreName}</td>
                                        <th className="fw-normal ps-2">Applicant Name</th>
                                        <td colSpan={2}>{selectedRecord.ApplicantName}</td>
                                    </tr>
                                    <tr>
                                        <th className="fw-normal ps-2">puc center Application type</th>
                                        <td colSpan={2}>{selectedRecord.PucCenterApplicationType}</td>
                                        <th className="fw-normal ps-2">User Name</th>
                                        <td colSpan={2}>{selectedRecord.UserName}</td>
                                    </tr>
                                    
                                    {/* Address Section */}
                                    <tr>
                                        <th colSpan={6} className="bg-secondary text-white text-center py-1 fw-normal fs-6">Address</th>
                                    </tr>
                                    <tr>
                                        <th className="fw-normal ps-2">Address 1</th>
                                        <td>{selectedRecord.Address1}</td>
                                        <th className="fw-normal ps-2">Address 2</th>
                                        <td>{selectedRecord.Address2}</td>
                                        <th className="fw-normal ps-2">Pin Code</th>
                                        <td>{selectedRecord.PinCode}</td>
                                    </tr>

                                    {/* Contact Section */}
                                    <tr>
                                        <th colSpan={6} className="bg-secondary text-white text-center py-1 fw-normal fs-6">Contact Details</th>
                                    </tr>
                                    <tr>
                                        <th className="fw-normal ps-2">Mobile no</th>
                                        <td colSpan={2}>{selectedRecord.MobileNo}</td>
                                        <th className="fw-normal ps-2">Email id</th>
                                        <td colSpan={2}>{selectedRecord.EmailId}</td>
                                    </tr>

                                    {/* Verification Remark */}
                                    <tr>
                                        <th colSpan={2} className="fw-bold fs-5 ps-2 py-3 align-middle">Site Verification Remark</th>
                                        <td colSpan={4} className="align-middle fs-5 font-monospace">
                                            {selectedRecord.SiteVerificationRemark}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            
                            <div className="d-flex justify-content-center gap-2 mt-2 bg-white border border-top-0 py-2">
                                <button className="btn btn-sm btn-light border px-4" onClick={handleSubmit}>Machine Details</button>
                                <button className="btn btn-sm btn-light border px-4"onClick={handleSubmit}>View Site Verified Document</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ApproveNewMachine;