import React, { useState } from "react";
import Pagination from "../../../../components/common/Pagination";
import PrintPUCCenterCertificateAdminService from "../../../../services/menu/Reports/PrintPUCCenterCertificateAdminService";

interface PrintCertificateDataType {
    PucCenterCode:string;
    PucAuthName:string;
    UserName: string;
    PuccAddr:string;    
    // inner Modal Info
    ApplicantNo: string;
    CertNo:string;
    CenterValidFrom:string;
    CenterValidTo:string;
    AmcValidFrom:string;
    AmcValidTo:string;
    CalibrationValidFrom:string;
    CalibrationValidTo:string;  
}
const Data: PrintCertificateDataType[] = [
    {
        PucCenterCode: "WB0310244",
        PucAuthName: "CONTAI EMISSION TESTING",
        UserName: "abc",
        PuccAddr: "ABC DEF",
        ApplicantNo: "AB1234",
        CertNo: "XYZ123",
        CenterValidFrom: "2024-01-01 10:30:00",
        CenterValidTo: "2025-01-01 10:30:00",
        AmcValidFrom: "2025-01-01 10:30:00",
        AmcValidTo: "2026-01-01 10:30:00",
        CalibrationValidFrom: "2025-01-01 10:30:00",
        CalibrationValidTo: "2026-01-01 10:30:00"
    },
    {
        PucCenterCode: "WB0210456",
        PucAuthName: "KOLKATA GREEN CHECK",
        UserName: "rahul",
        PuccAddr: "Salt Lake, Kolkata",
        ApplicantNo: "AB1235",
        CertNo: "XYZ124",
        CenterValidFrom: "2024-02-10 09:15:00",
        CenterValidTo: "2025-02-10 09:15:00",
        AmcValidFrom: "2025-02-10 09:15:00",
        AmcValidTo: "2026-02-10 09:15:00",
        CalibrationValidFrom: "2025-02-10 09:15:00",
        CalibrationValidTo: "2026-02-10 09:15:00"
    },
    {
        PucCenterCode: "WB0610789",
        PucAuthName: "HOWRAH POLLUTION CARE",
        UserName: "amit",
        PuccAddr: "Howrah Maidan",
        ApplicantNo: "AB1236",
        CertNo: "XYZ125",
        CenterValidFrom: "2024-03-05 11:00:00",
        CenterValidTo: "2025-03-05 11:00:00",
        AmcValidFrom: "2025-03-05 11:00:00",
        AmcValidTo: "2026-03-05 11:00:00",
        CalibrationValidFrom: "2025-03-05 11:00:00",
        CalibrationValidTo: "2026-03-05 11:00:00"
    },
    {
        PucCenterCode: "WB1110123",
        PucAuthName: "BARASAT EMISSION POINT",
        UserName: "suman",
        PuccAddr: "Barasat Station Road",
        ApplicantNo: "AB1237",
        CertNo: "XYZ126",
        CenterValidFrom: "2024-04-12 10:45:00",
        CenterValidTo: "2025-04-12 10:45:00",
        AmcValidFrom: "2025-04-12 10:45:00",
        AmcValidTo: "2026-04-12 10:45:00",
        CalibrationValidFrom: "2025-04-12 10:45:00",
        CalibrationValidTo: "2026-04-12 10:45:00"
    },
    {
        PucCenterCode: "WB1710678",
        PucAuthName: "BURDWAN AUTO TEST",
        UserName: "raj",
        PuccAddr: "GT Road, Burdwan",
        ApplicantNo: "AB1238",
        CertNo: "XYZ127",
        CenterValidFrom: "2024-05-08 08:30:00",
        CenterValidTo: "2025-05-08 08:30:00",
        AmcValidFrom: "2025-05-08 08:30:00",
        AmcValidTo: "2026-05-08 08:30:00",
        CalibrationValidFrom: "2025-05-08 08:30:00",
        CalibrationValidTo: "2026-05-08 08:30:00"
    },
    {
        PucCenterCode: "WB1910987",
        PucAuthName: "DARJEELING ECO TEST",
        UserName: "ankit",
        PuccAddr: "Chowrasta, Darjeeling",
        ApplicantNo: "AB1239",
        CertNo: "XYZ128",
        CenterValidFrom: "2024-06-14 12:15:00",
        CenterValidTo: "2025-06-14 12:15:00",
        AmcValidFrom: "2025-06-14 12:15:00",
        AmcValidTo: "2026-06-14 12:15:00",
        CalibrationValidFrom: "2025-06-14 12:15:00",
        CalibrationValidTo: "2026-06-14 12:15:00"
    },
    {
        PucCenterCode: "WB2510432",
        PucAuthName: "ASANSOL CLEAN AIR",
        UserName: "vivek",
        PuccAddr: "Burnpur Road, Asansol",
        ApplicantNo: "AB1240",
        CertNo: "XYZ129",
        CenterValidFrom: "2024-07-20 14:00:00",
        CenterValidTo: "2025-07-20 14:00:00",
        AmcValidFrom: "2025-07-20 14:00:00",
        AmcValidTo: "2026-07-20 14:00:00",
        CalibrationValidFrom: "2025-07-20 14:00:00",
        CalibrationValidTo: "2026-07-20 14:00:00"
    },
    {
        PucCenterCode: "WB3110567",
        PucAuthName: "CONTAI AUTO CARE",
        UserName: "pritam",
        PuccAddr: "Contai Bypass",
        ApplicantNo: "AB1241",
        CertNo: "XYZ130",
        CenterValidFrom: "2024-08-18 09:45:00",
        CenterValidTo: "2025-08-18 09:45:00",
        AmcValidFrom: "2025-08-18 09:45:00",
        AmcValidTo: "2026-08-18 09:45:00",
        CalibrationValidFrom: "2025-08-18 09:45:00",
        CalibrationValidTo: "2026-08-18 09:45:00"
    },
    {
        PucCenterCode: "WB3810345",
        PucAuthName: "KALYANI VEHICLE CHECK",
        UserName: "arjun",
        PuccAddr: "Kalyani Main Road",
        ApplicantNo: "AB1242",
        CertNo: "XYZ131",
        CenterValidFrom: "2024-09-25 15:20:00",
        CenterValidTo: "2025-09-25 15:20:00",
        AmcValidFrom: "2025-09-25 15:20:00",
        AmcValidTo: "2026-09-25 15:20:00",
        CalibrationValidFrom: "2025-09-25 15:20:00",
        CalibrationValidTo: "2026-09-25 15:20:00"
    },
    {
        PucCenterCode: "WB4510999",
        PucAuthName: "SILIGURI EMISSION HUB",
        UserName: "deep",
        PuccAddr: "Hill Cart Road, Siliguri",
        ApplicantNo: "AB1243",
        CertNo: "XYZ132",
        CenterValidFrom: "2024-10-30 16:10:00",
        CenterValidTo: "2025-10-30 16:10:00",
        AmcValidFrom: "2025-10-30 16:10:00",
        AmcValidTo: "2026-10-30 16:10:00",
        CalibrationValidFrom: "2025-10-30 16:10:00",
        CalibrationValidTo: "2026-10-30 16:10:00"
    }
];
const PrintPUCCenterCertificateAdmin: React.FC = () => {

    

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedRecord, setSelectedRecord] = useState<PrintCertificateDataType | null>(null);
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
    const handleDownload = () =>{
        PrintPUCCenterCertificateAdminService(selectedRecord);
    }

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-3 ms-2" id="issuePUCcol">
                <strong>Print PUC Certificate</strong>
            </h4>
            
            <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
                <div className="p-0 border rounded-3">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle text-center mb-0">
                            <thead className="table-light align-middle">
                                <tr>
                                    <th>
                                        PUC Centre Code 
                                    </th>
                                    <th>
                                        PUCC Authorised Name
                                    </th>
                                    <th>
                                        UserName
                                    </th>
                                    <th>
                                        PUCC Address
                                    </th>
                                    <th>
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentRows.length > 0 ? (
                                    currentRows.map((row: PrintCertificateDataType, index: number) => (
                                        <tr key={index}>
                                            <td>{row.PucCenterCode}</td>
                                            <td>{row.PucAuthName}</td>
                                            <td>{row.UserName}</td>
                                            <td>{row.PuccAddr}</td>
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
                                        <td colSpan={4} className="text-start fw-bold py-4 ps-4">No records found.</td>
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
                        <div className="card-header  d-flex justify-content-end align-items-center">
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={handleCloseModal}
                            >close</button>
                        </div>

                        {/* Modal Body */}
                        <div className="card-body p-3">
                            <div className="text-center">
                                <h4>
                                    WEST BENGAL MOTOR VEHICLES DEPARTMENT
                                </h4>
                                <h4>
                                    AUTHORIZATION TO ISSUE PUCC CERTIFICATE
                                </h4>
                                <div className="table-responsive mb-3">
                                    <table className="table table-bordered table-hover align-middle text-center mb-0">
                                        <tbody>
                                            <tr>
                                            <td><strong>Application No: </strong></td>
                                            <td>{selectedRecord.ApplicantNo}</td>
                                            <td><strong>Certificate No: </strong></td>
                                            <td>{selectedRecord.CertNo}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <h5>This is to Certify that: {selectedRecord.PucAuthName}</h5>
                                <h5>Address: {selectedRecord.PuccAddr}</h5>
                                <h5>Center Validity Period: from {selectedRecord.CenterValidFrom} to {selectedRecord.CenterValidTo}</h5>
                                <h5>AMC Validity Period: from {selectedRecord.AmcValidFrom} to {selectedRecord.AmcValidTo}</h5>
                                <h5>Calibration Validity Period: from {selectedRecord.CalibrationValidFrom} to {selectedRecord.CalibrationValidTo}</h5>
                                <div className="d-flex flex-row justify-content-center mt-4">
                                    <button
                                    className="btn btn-sm btn-outline-secondary"
                                    onClick={handleDownload}
                                    >
                                        Download
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PrintPUCCenterCertificateAdmin;