import React, { useState } from "react";
import Pagination from "../../components/common/Pagination";
import MachineModificationApprovalService from "../../services/menu/site-verifier/MachineModificationApprovalService";
interface MachineInfo {
    MachineType: string;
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
    ManufacturingYear: string;
    LambdaTestCapability: string;
    RectificationDetails: string;
    RectificationTypeAppNo: string;
    BsNorms: string;
    BsNormsUptoDate: string;
}

interface MachineVerificationRecord {
    PucApplicationId: string;
    PucCentreName: string;
    Address1: string;
    ApplicationDate: string;
    ApplicationPurpose: string;
    ApplicantName: string;
    Address2: string;
    PinCode: string;
    MobileNo: string;
    EmailId: string;
    OldMachine: MachineInfo;
    NewMachine: MachineInfo;
}

const MachineModificationApprovalSV: React.FC = () => {
    const Data: MachineVerificationRecord[] = [
        {
            PucApplicationId: "WB231012U0000009",
            PucCentreName: "KOLKATA PUCC",
            Address1: "PARK STREET",
            ApplicationDate: "2023-10-12 11:48:05.500737",
            ApplicationPurpose: "Machine Details Altration",
            ApplicantName: "AMIT KUMAR",
            Address2: "PARK STREET 2",
            PinCode: "700017",
            MobileNo: "9934417853",
            EmailId: "parkeramit00@gmail.com",
            OldMachine: {
                MachineType: "Multi Gas Analyser",
                ManufacturerName: "AIRSON ELECTRONICS",
                ModelName: "test3",
                SerialNumber: "12352",
                TypeApprovalAgencyName: "Arai",
                TypeApprovalCertNo: "aetqewt",
                TypeApprovalValidFrom: "10-Dec-2018",
                TypeApprovalValidUpto: "31-Dec-2026",
                AmcDate: "01-Sep-2023",
                AmcExpireDate: "30-Aug-2024",
                MachineCalibFromDate: "01-Sep-2023",
                MachineCalibToDate: "29-Dec-2023",
                ManufacturingYear: "2023",
                LambdaTestCapability: "true",
                RectificationDetails: "02",
                RectificationTypeAppNo: "",
                BsNorms: "BS-VI",
                BsNormsUptoDate: ""
            },
            NewMachine: {
                MachineType: "Multi Gas Analyser",
                ManufacturerName: "Netel (India) Limited.",
                ModelName: "bbbbbbbbb",
                SerialNumber: "12352",
                TypeApprovalAgencyName: "Arai",
                TypeApprovalCertNo: "abc/llk/098",
                TypeApprovalValidFrom: "29-Mar-2019",
                TypeApprovalValidUpto: "31-Dec-2026",
                AmcDate: "01-Sep-2023",
                AmcExpireDate: "30-Aug-2024",
                MachineCalibFromDate: "01-Sep-2023",
                MachineCalibToDate: "29-Dec-2023",
                ManufacturingYear: "2023",
                LambdaTestCapability: "true",
                RectificationDetails: "02",
                RectificationTypeAppNo: "",
                BsNorms: "BS-VI",
                BsNormsUptoDate: ""
            }
        },
        {
            PucApplicationId: "WB231016U0000001",
            PucCentreName: "KOLKATA EMISSION CENTRE",
            Address1: "KOLKATA",
            ApplicationDate: "2023-10-16 12:11:08.155892",
            ApplicationPurpose: "Machine Details Altration", ApplicantName: "RAHUL DAS", Address2: "SECTOR 5", PinCode: "700091", MobileNo: "9876543210", EmailId: "rahul@test.com",
            OldMachine: { MachineType: "Smoke Meter", ManufacturerName: "AVL", ModelName: "437C", SerialNumber: "AVL123", TypeApprovalAgencyName: "ARAI", TypeApprovalCertNo: "AVL/123", TypeApprovalValidFrom: "01-Jan-2020", TypeApprovalValidUpto: "31-Dec-2025", AmcDate: "15-May-2023", AmcExpireDate: "14-May-2024", MachineCalibFromDate: "10-Jun-2023", MachineCalibToDate: "09-Dec-2023", ManufacturingYear: "2019", LambdaTestCapability: "false", RectificationDetails: "", RectificationTypeAppNo: "", BsNorms: "BS-IV", BsNormsUptoDate: "" },
            NewMachine: { MachineType: "Smoke Meter", ManufacturerName: "AVL", ModelName: "437C", SerialNumber: "AVL123", TypeApprovalAgencyName: "ARAI", TypeApprovalCertNo: "AVL/123", TypeApprovalValidFrom: "01-Jan-2020", TypeApprovalValidUpto: "31-Dec-2025", AmcDate: "15-May-2024", AmcExpireDate: "14-May-2025", MachineCalibFromDate: "10-Dec-2023", MachineCalibToDate: "09-Jun-2024", ManufacturingYear: "2019", LambdaTestCapability: "false", RectificationDetails: "", RectificationTypeAppNo: "", BsNorms: "BS-IV", BsNormsUptoDate: "" }
        },
        {
            PucApplicationId: "WB240219U0000004",
            PucCentreName: "TTTT",
            Address1: "TT6",
            ApplicationDate: "2024-02-19 13:21:07.538676",
            ApplicationPurpose: "Machine Details Altration", ApplicantName: "TEST USER", Address2: "", PinCode: "700001", MobileNo: "9000000000", EmailId: "test@test.com",
            OldMachine: { MachineType: "Multi Gas Analyser", ManufacturerName: "TEST", ModelName: "T1", SerialNumber: "111", TypeApprovalAgencyName: "Arai", TypeApprovalCertNo: "T/111", TypeApprovalValidFrom: "01-Jan-2021", TypeApprovalValidUpto: "31-Dec-2026", AmcDate: "01-Jan-2023", AmcExpireDate: "31-Dec-2023", MachineCalibFromDate: "01-Jan-2023", MachineCalibToDate: "30-Jun-2023", ManufacturingYear: "2020", LambdaTestCapability: "true", RectificationDetails: "", RectificationTypeAppNo: "", BsNorms: "BS-VI", BsNormsUptoDate: "" },
            NewMachine: { MachineType: "Multi Gas Analyser", ManufacturerName: "TEST", ModelName: "T1", SerialNumber: "111", TypeApprovalAgencyName: "Arai", TypeApprovalCertNo: "T/111", TypeApprovalValidFrom: "01-Jan-2021", TypeApprovalValidUpto: "31-Dec-2026", AmcDate: "01-Jan-2024", AmcExpireDate: "31-Dec-2024", MachineCalibFromDate: "01-Jul-2023", MachineCalibToDate: "31-Dec-2023", ManufacturingYear: "2020", LambdaTestCapability: "true", RectificationDetails: "", RectificationTypeAppNo: "", BsNorms: "BS-VI", BsNormsUptoDate: "" }
        }
    ];

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedRecord, setSelectedRecord] = useState<MachineVerificationRecord | null>(null);

    // Pagination Logic
    const rowsPerPage = 5;
    const lastRowIndex = currentPage * rowsPerPage;
    const firstRowIndex = lastRowIndex - rowsPerPage;
    const currentRows = Data.slice(firstRowIndex, lastRowIndex);
    const totalPage = Math.ceil(Data.length / rowsPerPage);

    const handleCloseModal = () => {
        setSelectedRecord(null);
    };

    const handleAction = () => {
            MachineModificationApprovalService(selectedRecord);
            handleCloseModal();
    };

    const renderMachineDetails = (machine: MachineInfo, title: string) => (
        <>
            <tr>
                <th colSpan={6} className="bg-secondary text-white text-center py-2">{title}</th>
            </tr>
            <tr>
                <td colSpan={6} className="text-center bg-light fw-bold py-1">Machine Type:{machine.MachineType}</td>
            </tr>
            <tr>
                <th className="bg-light">Manufacturer Name</th>
                <td>{machine.ManufacturerName}</td>
                <th className="bg-light">Model Name</th>
                <td>{machine.ModelName}</td>
                <th className="bg-light">Serial Number</th>
                <td>{machine.SerialNumber}</td>
            </tr>
            <tr>
                <th className="bg-light">Type Approval Agency Name</th>
                <td colSpan={2}>{machine.TypeApprovalAgencyName}</td>
                <th className="bg-light">Type Approval Certificate Number</th>
                <td colSpan={2}>{machine.TypeApprovalCertNo}</td>
            </tr>
            <tr>
                <th className="bg-light">Type Approval Valid From</th>
                <td colSpan={2}>{machine.TypeApprovalValidFrom}</td>
                <th className="bg-light">Type Approval Valid Upto</th>
                <td colSpan={2}>{machine.TypeApprovalValidUpto}</td>
            </tr>
            <tr>
                <th className="bg-light">AMC Date</th>
                <td colSpan={2}>{machine.AmcDate}</td>
                <th className="bg-light">AMC Expire Date</th>
                <td colSpan={2}>{machine.AmcExpireDate}</td>
            </tr>
            <tr>
                <th className="bg-light">Machine Calibration From Date</th>
                <td colSpan={2}>{machine.MachineCalibFromDate}</td>
                <th className="bg-light">Machine Calibration To Date</th>
                <td colSpan={2}>{machine.MachineCalibToDate}</td>
            </tr>
            <tr>
                <th colSpan={3} className="bg-light border-end-0">Manufacturing Year :{machine.ManufacturingYear}</th>
                <td colSpan={3} className="border-start-0"></td>
            </tr>
            <tr>
                <th className="bg-light">Lambda Test Capability:</th>
                <td>{machine.LambdaTestCapability}</td>
                <th className="bg-light">Rectification Details:</th>
                <td>{machine.RectificationDetails}</td>
                <th className="bg-light">RectificationType approval No:</th>
                <td>{machine.RectificationTypeAppNo}</td>
            </tr>
            <tr>
                <th className="bg-light">BS Norms:</th>
                <td colSpan={2}>{machine.BsNorms}</td>
                <th className="bg-light">BS Norms Upto Date:</th>
                <td colSpan={2}>{machine.BsNormsUptoDate}</td>
            </tr>
        </>
    );

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-3 ms-2" id="issuePUCcol"><strong>Machine Details Approve</strong></h4>
            <div className="bg-white p-0 rounded-3 shadow-sm border mb-4">               
                <div className="p-0">                  
                    <div className="table-responsive p-3">
                        <table className="table table-hover align-middle text-start">
                            <thead className="table-light align-middle text-center">
                                <tr>
                                    <th>
                                        PUC Application Id
                                    </th>
                                    <th>
                                        PUC Centre Name
                                    </th>
                                    <th>
                                        Address 1
                                    </th>
                                    <th>
                                        Application Date
                                    </th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentRows.length > 0 ? (
                                    currentRows.map((row: MachineVerificationRecord, index: number) => (
                                        <tr key={index}>
                                            <td>{row.PucApplicationId}</td>
                                            <td>{row.PucCentreName}</td>
                                            <td>{row.Address1}</td>
                                            <td>{row.ApplicationDate}</td>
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
                                        <td colSpan={5} className="text-center text-muted py-4">No Records Found</td>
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
                        style={{ width: "95%", maxWidth: "1200px", maxHeight: "95vh", overflowY: "auto", borderRadius: "8px" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <strong className="fs-5">{selectedRecord.PucCentreName} -</strong>
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={handleCloseModal}
                            >
                                Close
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="card-body p-3">
                            <div className="table-responsive">
                                {/* Using a 6-column grid table to match the dense layout of the screenshot */}
                                <table className="table table-bordered table-sm align-middle text-start" style={{ fontSize: "0.9rem" }}>
                                    <tbody>
                                        {/* Row 1 */}
                                        <tr>
                                            <th colSpan={3} className="bg-light w-50">Application Purpose</th>
                                            <td colSpan={3} className="w-50">{selectedRecord.ApplicationPurpose}</td>
                                        </tr>
                                        {/* Row 2 */}
                                        <tr>
                                            <th colSpan={3} className="bg-light">PUC Application Id</th>
                                            <td colSpan={3}>{selectedRecord.PucApplicationId}</td>
                                        </tr>
                                        {/* Row 3 */}
                                        <tr>
                                            <th className="bg-light" style={{ width: "16.66%" }}>PUC Centre Name</th>
                                            <td colSpan={2} style={{ width: "33.33%" }}>{selectedRecord.PucCentreName}</td>
                                            <th className="bg-light" style={{ width: "16.66%" }}>Applicant Name</th>
                                            <td colSpan={2} style={{ width: "33.33%" }}>{selectedRecord.ApplicantName}</td>
                                        </tr>

                                        {/* Address Section */}
                                        <tr>
                                            <th colSpan={6} className="bg-secondary text-white text-center py-2">Address</th>
                                        </tr>
                                        <tr>
                                            <th className="bg-light">Address 1</th>
                                            <td>{selectedRecord.Address1}</td>
                                            <th className="bg-light">Address 2</th>
                                            <td>{selectedRecord.Address2}</td>
                                            <th className="bg-light">Pin Code</th>
                                            <td>{selectedRecord.PinCode}</td>
                                        </tr>

                                        {/* Contact Section */}
                                        <tr>
                                            <th colSpan={6} className="bg-secondary text-white text-center py-2">Contact Details</th>
                                        </tr>
                                        <tr>
                                            <th className="bg-light">Mobile no</th>
                                            <td colSpan={2}>{selectedRecord.MobileNo}</td>
                                            <th className="bg-light">Email id</th>
                                            <td colSpan={2}>{selectedRecord.EmailId}</td>
                                        </tr>

                                        {/* Old Machine Details */}
                                        {renderMachineDetails(selectedRecord.OldMachine, "Old Machine Details")}

                                        {/* New Machine Details */}
                                        {renderMachineDetails(selectedRecord.NewMachine, "New Machine Details")}

                                    </tbody>
                                </table>
                            </div>

                            {/* Actions */}
                            <div className="d-flex justify-content-center gap-3 mt-4 mb-2">
                                <button className="btn btn-outline-secondary px-4">
                                    View Document
                                </button>
                                <button 
                                    className="btn btn-outline-success px-4"
                                    onClick={() => handleAction()}
                                >
                                    Approve
                                </button>
                                <button 
                                    className="btn btn-outline-danger px-4"
                                    onClick={() => handleAction()}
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
};

export default MachineModificationApprovalSV;