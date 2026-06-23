import React, { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import MergePucCentreApprovalService from "../../../services/menu/PUCC_center/MergePucCentreApprovalService";

interface CenterMachine {
    MachineType: string;
    MachineStatus: string;
    ManufacturerName: string;
    ModelName: string;
    SerialNumber: string;
    TypeApprovalAgencyName: string;
    TypeApprovalCertNo: string;
    TypeApprovalValidFrom: string;
    TypeApprovalValidUpto: string;
    AmcDate: string;
    AmcExpireDate: string;
    MachineCalibFromDate: string;
    MachineCalibToDate: string;
}

interface CenterDetails {
    PucAppId: string;
    PuccCode: string;
    CenterName: string;
    ApplicantName: string;
    Address1: string;
    Address2: string;
    PinCode: string;
    MobileNo: string;
    EmailId: string;
    Machines: CenterMachine[];
}

interface MergeApprovalRecord {
    ApplicationId: string;
    RequestedCenterCode: string;
    MergedCenterCode: string;
    RequestedDetails: CenterDetails;
    MergedDetails: CenterDetails;
    ApprovedBy: string;
}

// Reusable mock machines array based on the screenshot
const mockMachinesList: CenterMachine[] = [
    {
        MachineType: "Opacity Meter",
        MachineStatus: "Active",
        ManufacturerName: "Netel (India) Limited.",
        ModelName: "",
        SerialNumber: "43",
        TypeApprovalAgencyName: "Arai",
        TypeApprovalCertNo: "abc/llk/099",
        TypeApprovalValidFrom: "12-Aug-2020",
        TypeApprovalValidUpto: "11-Aug-2021",
        AmcDate: "23-Jul-2020",
        AmcExpireDate: "22-Jul-2021",
        MachineCalibFromDate: "01-Jun-2021",
        MachineCalibToDate: "28-Sep-2021"
    },
    {
        MachineType: "Opacity Meter",
        MachineStatus: "Active",
        ManufacturerName: "Netel (India) Limited.",
        ModelName: "",
        SerialNumber: "44",
        TypeApprovalAgencyName: "Arai",
        TypeApprovalCertNo: "abc/llk/098",
        TypeApprovalValidFrom: "29-Mar-2019",
        TypeApprovalValidUpto: "18-Mar-2020",
        AmcDate: "08-Jul-2020",
        AmcExpireDate: "07-Jul-2021",
        MachineCalibFromDate: "01-Jun-2021",
        MachineCalibToDate: "28-Sep-2021"
    }
];

const MergePucCentreApproval: React.FC = () => {
    const Data: MergeApprovalRecord[] = [
        {
            ApplicationId: "WB210615U0000007",
            RequestedCenterCode: "WB0310170",
            MergedCenterCode: "WB0310171",
            ApprovedBy: "TEST",
            RequestedDetails: {
                PucAppId: "WB200723U0000003",
                PuccCode: "WB0310170",
                CenterName: "SAM 23072020",
                ApplicantName: "SAM23072020",
                Address1: "CCBCBCBCVCVB",
                Address2: "CBVCBCBCBV",
                PinCode: "798779",
                MobileNo: "9330963672",
                EmailId: "sam_adin@yahoo.co.in",
                Machines: mockMachinesList // Added mock data here
            },
            MergedDetails: {
                PucAppId: "WB200723U0000007",
                PuccCode: "WB0310171",
                CenterName: "SAM 23072020 EX",
                ApplicantName: "SAM EX 23072020",
                Address1: "GHGHGJHGGH",
                Address2: "JHGHGJGGJ",
                PinCode: "789797",
                MobileNo: "9330963672",
                EmailId: "sam_adin@yahoo.co.in",
                Machines: mockMachinesList // Added mock data here
            }
        },
        {
            ApplicationId: "WB211002U0000008",
            RequestedCenterCode: "WB0310255",
            MergedCenterCode: "WB0310238",
            ApprovedBy: "ADMIN_KOLKATA",
            RequestedDetails: {
                PucAppId: "WB210810U0000012",
                PuccCode: "WB0310255",
                CenterName: "KOLKATA AUTO CHECK",
                ApplicantName: "Namit DAS",
                Address1: "SALT LAKE SEC 5",
                Address2: "NEAR SDF",
                PinCode: "700091",
                MobileNo: "9876543210",
                EmailId: "Naman.das@test.com",
                Machines: mockMachinesList
            },
            MergedDetails: {
                PucAppId: "WB210810U0000015",
                PuccCode: "WB0310238",
                CenterName: "KOLKATA AUTO CHECK MAIN",
                ApplicantName: "Naman DAS MAIN",
                Address1: "SALT LAKE SEC 1",
                Address2: "CITY CENTER",
                PinCode: "700064",
                MobileNo: "9876543210",
                EmailId: "Naman.das@test.com",
                Machines: mockMachinesList
            }
        },
        {
            ApplicationId: "WB211109U0000010",
            RequestedCenterCode: "WB0310259",
            MergedCenterCode: "WB0310258",
            ApprovedBy: "SUPER_ADMIN",
            RequestedDetails: {
                PucAppId: "WB210905U0000044",
                PuccCode: "WB0310259",
                CenterName: "ECO EMISSION TEST",
                ApplicantName: "AMIT SHARMA",
                Address1: "NEW TOWN ACTION AREA 1",
                Address2: "DLF 1",
                PinCode: "700156",
                MobileNo: "9123456789",
                EmailId: "amit.eco@mail.com",
                Machines: mockMachinesList
            },
            MergedDetails: {
                PucAppId: "WB210905U0000045",
                PuccCode: "WB0310258",
                CenterName: "ECO EMISSION TEST HUB",
                ApplicantName: "AMIT SHARMA",
                Address1: "NEW TOWN ACTION AREA 2",
                Address2: "ECO PARK",
                PinCode: "700157",
                MobileNo: "9123456789",
                EmailId: "amit.eco@mail.com",
                Machines: mockMachinesList
            }
        }
    ];

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedRecord, setSelectedRecord] = useState<MergeApprovalRecord | null>(null);
    const [showMachineModal, setShowMachineModal] = useState<'Requested' | 'Merged' | null>(null);
    const [verificationRemark, setVerificationRemark] = useState<string>("");

    // Pagination Logic
    const rowsPerPage = 5;
    const lastRowIndex = currentPage * rowsPerPage;
    const firstRowIndex = lastRowIndex - rowsPerPage;
    const currentRows = Data.slice(firstRowIndex, lastRowIndex);
    const totalPage = Math.ceil(Data.length / rowsPerPage);

    const handleCloseModal = () => {
        setSelectedRecord(null);
        setVerificationRemark("");
        setShowMachineModal(null);
    };

    const handleAction = (actionType: "Approve" | "Reject") => {
        if (selectedRecord) {
            const payload = {
                ApplicationId: selectedRecord.ApplicationId,
                Action: actionType,
                Remark: verificationRemark
            };
            console.log(`Payload for ${actionType}:`, payload);
            MergePucCentreApprovalService(payload);
            handleCloseModal();
        }
    };

    const renderCenterDetails = (details: CenterDetails, title: string) => {
        // Calculate centerType correctly based on the title passed
        const centerType = title.includes("Requested") ? "Requested" : "Merged";

        return (
            <>
                <tr>
                    <th colSpan={6} className="bg-secondary text-white text-center py-2">{title}</th>
                </tr>
                <tr>
                    <th className="bg-light" style={{ width: "16.66%" }}>PUC Application Id</th>
                    <td colSpan={2} style={{ width: "33.33%" }}>{details.PucAppId}</td>
                    <th className="bg-light" style={{ width: "16.66%" }}>PUCC centre code</th>
                    <td colSpan={2} style={{ width: "33.33%" }}>{details.PuccCode}</td>
                </tr>
                <tr>
                    <th className="bg-light">PUC Centre Name</th>
                    <td colSpan={2}>{details.CenterName}</td>
                    <th className="bg-light">Applicant Name</th>
                    <td colSpan={2}>{details.ApplicantName}</td>
                </tr>

                {/* Sub-section: Address */}
                <tr>
                    <th colSpan={6} className="bg-secondary text-white text-center py-2">PUC Centre Address</th>
                </tr>
                <tr>
                    <th className="bg-light">Address 1</th>
                    <td>{details.Address1}</td>
                    <th className="bg-light">Address 2</th>
                    <td>{details.Address2}</td>
                    <th className="bg-light">Pin Code</th>
                    <td>{details.PinCode}</td>
                </tr>

                {/* Sub-section: Contact */}
                <tr>
                    <th colSpan={6} className="bg-secondary text-white text-center py-2">Contact Details</th>
                </tr>
                <tr>
                    <th className="bg-light">Mobile no</th>
                    <td colSpan={2}>{details.MobileNo}</td>
                    <th className="bg-light">Email id</th>
                    <td colSpan={2}>{details.EmailId}</td>
                </tr>
                <tr>
                    <td colSpan={6} className="text-center py-3 bg-white">
                        <button 
                            className="btn btn-sm btn-outline-secondary px-4" 
                            onClick={() => setShowMachineModal(centerType)}
                        >
                            Machine Details
                        </button>
                    </td>
                </tr>
            </>
        );
    };

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-3 ms-2" id="issuePUCcol">
                <strong>Merge PUC Centre Approval Details</strong>
            </h4>
            
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                {/* Verification Status Filter */}
                <div className="row mb-4">
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">Verification Status</label>
                        <select className="form-select">
                            <option value="Approved">Approved</option>
                            <option value="Pending">Pending</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                </div>

                <div className="p-0 border rounded-3">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle text-center mb-0">
                            <thead className="table-light align-middle">
                                <tr>
                                    <th>PUC Application Id</th>
                                    <th>Requested Center Code</th>
                                    <th>Merged Center Code</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentRows.length > 0 ? (
                                    currentRows.map((row: MergeApprovalRecord, index: number) => (
                                        <tr key={index}>
                                            <td>{row.ApplicationId}</td>
                                            <td>{row.RequestedCenterCode}</td>
                                            <td>{row.MergedCenterCode}</td>
                                            <td className="text-center">
                                                <button 
                                                    className="btn btn-sm btn-outline-secondary text-nowrap"
                                                    onClick={() => setSelectedRecord(row)}
                                                >
                                                    Verify Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="text-center text-muted py-4">No Records Found</td>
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
            </div>

            {/* PRIMARY DETAILS MODAL */}
            {selectedRecord && (
                <div
                    className="overlay d-flex justify-content-center align-items-center"
                    style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0, 0, 0, 0.6)", zIndex: 1050 }}
                    onClick={handleCloseModal}
                >
                    <div
                        className="overlay-card card shadow-lg"
                        style={{ width: "95%", maxWidth: "1000px", maxHeight: "95vh", overflowY: "auto", borderRadius: "8px" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <strong className="fs-5">{selectedRecord.ApplicationId}</strong>
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={handleCloseModal}
                            >
                                close
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="card-body p-3">
                            <div className="table-responsive">
                                <table className="table table-bordered table-sm align-middle text-start mb-0" style={{ fontSize: "0.95rem" }}>
                                    <tbody>
                                        {/* Requested Center Details */}
                                        {renderCenterDetails(selectedRecord.RequestedDetails, "Requested Center Details")}

                                        {/* Merged Center Details */}
                                        {renderCenterDetails(selectedRecord.MergedDetails, "Merged Center Details")}

                                        {/* Footer / Remark Section */}
                                        <tr>
                                            <th colSpan={2} className="bg-light align-middle text-center w-25">Site Verification Remark</th>
                                            <td colSpan={4} className="p-3">
                                                <textarea
                                                    className="form-control"
                                                    rows={2}
                                                    maxLength={50}
                                                    value={verificationRemark}
                                                    onChange={(e) => setVerificationRemark(e.target.value)}
                                                ></textarea>
                                                <small className="text-muted d-block mt-1">
                                                    {50 - verificationRemark.length} characters remaining.
                                                </small>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th colSpan={2} className="bg-light align-middle text-center">Approved By</th>
                                            <td colSpan={4} className="fw-bold px-3 py-2">
                                                {selectedRecord.ApprovedBy}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            {/* Actions */}
                            <div className="d-flex justify-content-center gap-3 mt-4 mb-2">
                                <button 
                                    className="btn btn-outline-success px-5"
                                    onClick={() => handleAction("Approve")}
                                >
                                    Approve
                                </button>
                                <button 
                                    className="btn btn-outline-danger px-5"
                                    onClick={() => handleAction("Reject")}
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* SECONDARY MODAL: MACHINE DETAILS */}
            {showMachineModal && selectedRecord && (
                <div
                    className="overlay d-flex justify-content-center align-items-center"
                    style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0, 0, 0, 0.7)", zIndex: 1060 }}
                    onClick={() => setShowMachineModal(null)}
                >
                    <div
                        className="overlay-card card shadow-lg"
                        style={{ width: "95%", maxWidth: "950px", maxHeight: "90vh", overflowY: "auto", borderRadius: "8px" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <strong className="fs-6 text-uppercase">
                                MACHINE DETAILS {showMachineModal} CENTRE
                            </strong>
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={() => setShowMachineModal(null)}
                            >
                                close
                            </button>
                        </div>
                        <div className="card-body p-3">
                            <div className="table-responsive">
                                <table className="table table-bordered table-sm align-middle mb-0" style={{ fontSize: "0.9rem" }}>
                                    <tbody>
                                        {selectedRecord[showMachineModal === 'Requested' ? 'RequestedDetails' : 'MergedDetails'].Machines.map((machine, idx) => (
                                            <React.Fragment key={idx}>
                                                <tr>
                                                    <td colSpan={3} className="text-center py-2 bg-light">Machine Type: {machine.MachineType}</td>
                                                    <td colSpan={3} className="text-center py-2 bg-light">Machine Status: {machine.MachineStatus}</td>
                                                </tr>
                                                <tr>
                                                    <th className="bg-light" style={{ width: '20%' }}>Manufacturer Name</th>
                                                    <td style={{ width: '20%' }}>{machine.ManufacturerName}</td>
                                                    <th className="bg-light" style={{ width: '15%' }}>Model Name</th>
                                                    <td style={{ width: '15%' }}>{machine.ModelName}</td>
                                                    <th className="bg-light" style={{ width: '20%' }}>Serial Number</th>
                                                    <td style={{ width: '10%' }}>{machine.SerialNumber}</td>
                                                </tr>
                                                <tr>
                                                    <th className="bg-light">Type Approval Agency Name</th>
                                                    <td colSpan={3}>{machine.TypeApprovalAgencyName}</td>
                                                    <th className="bg-light">Type Approval Certificate Number</th>
                                                    <td>{machine.TypeApprovalCertNo}</td>
                                                </tr>
                                                <tr>
                                                    <th className="bg-light">Type Approval Valid From</th>
                                                    <td colSpan={3}>{machine.TypeApprovalValidFrom}</td>
                                                    <th className="bg-light">Type Approval Valid Upto</th>
                                                    <td>{machine.TypeApprovalValidUpto}</td>
                                                </tr>
                                                <tr>
                                                    <th className="bg-light">AMC Date</th>
                                                    <td colSpan={3}>{machine.AmcDate}</td>
                                                    <th className="bg-light">AMC Expire Date</th>
                                                    <td>{machine.AmcExpireDate}</td>
                                                </tr>
                                                <tr>
                                                    <th className="bg-light">Machine Calibration From Date</th>
                                                    <td colSpan={3}>{machine.MachineCalibFromDate}</td>
                                                    <th className="bg-light">Machine Calibration To Date</th>
                                                    <td>{machine.MachineCalibToDate}</td>
                                                </tr>
                                            </React.Fragment>
                                        ))}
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

export default MergePucCentreApproval;