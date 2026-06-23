import React, { useState } from "react";
import Pagination from "../../../components/common/Pagination"; 
import CalibrationApproveService from "../../../services/menu/Machine/CalibrationApproveService";

interface CalibrationRecord {
    PucApplicationId: string;
    PucCentreName: string;
    Address1: string;
    ApplicationDate: string;
    PuCCentreCode: string;
    ApplicantName: string;
    MobileNo: string;
    EmailId: string;
    ValidFrom: string;
    ValidUpto: string;
    AmcDate: string;
    AmcExpireDate: string;
    ManufacturerName: string;
    ModelName: string;
    TypeApprovalCertNo: string;
    SerialNumber: string;
    TypeApprovalAgency: string;
    TypeApprovalValidFrom: string;
    TypeApprovalValidUpto: string;
    ManufacturingYear: string;
    LambdaTestCapability: string;
    RectificationDetails: string;
    RectificationTypeAppNo: string;
    BsNorms: string;
    BsNormsUptoDate: string;
    ExistingCalibFrom: string;
    ExistingCalibTo: string;
    NewCalibFrom: string;
    NewCalibTo: string;
    siteRemark: string;
}

const MachineCalibrationApproval: React.FC = () => {
    const Data: CalibrationRecord[] = [
        {
            PucApplicationId: "WB230802U0000002",
            PucCentreName: "TEST",
            Address1: "CGHFDHFDHFH",
            ApplicationDate: "2023-08-02 10:58:06.84204",
            PuCCentreCode: "WB0310155",
            ApplicantName: "PUCC TEST",
            MobileNo: "9836799639",
            EmailId: "AVC@gmail.com",
            ValidFrom: "12/08/2024",
            ValidUpto: "11/08/2027",
            AmcDate: "26/03/2025",
            AmcExpireDate: "01/01/2027",
            ManufacturerName: "Netel (India) Limited.",
            ModelName: "",
            TypeApprovalCertNo: "abc/llk/098",
            SerialNumber: "QWEEEEEEE",
            TypeApprovalAgency: "Arai",
            TypeApprovalValidFrom: "Fri Mar 29 00:00:00 IST 2019",
            TypeApprovalValidUpto: "Wed Mar 18 00:00:00 IST 2026",
            ManufacturingYear: "2011",
            LambdaTestCapability: "false",
            RectificationDetails: "AAAAAAAA",
            RectificationTypeAppNo: "",
            BsNorms: "BS-IV",
            BsNormsUptoDate: "",
            ExistingCalibFrom: "01/06/2020",
            ExistingCalibTo: "01/01/2027",
            NewCalibFrom: "29/05/2024",
            NewCalibTo: "25/09/2024",
            siteRemark: ""
        },
        {
    PucApplicationId: "WB260619U0000412",
    PucCentreName: "SREERAM AUTO CHECK",
    Address1: "55, RASHBEHARI AVENUE, KOLKATA",
    ApplicationDate: "2026-06-19 10:30:15.12455",
    PuCCentreCode: "WB0211452",
    ApplicantName: "PRADIP CHATTERJEE",
    MobileNo: "9831234567",
    EmailId: "sreeramauto@gmail.com",
    ValidFrom: "25/06/2026",
    ValidUpto: "24/06/2029",
    AmcDate: "15/03/2026",
    AmcExpireDate: "14/03/2027",
    ManufacturerName: "AVL India Software Pvt. Ltd.",
    ModelName: "DIGAS 444",
    TypeApprovalCertNo: "AVL/TA/2022/99",
    SerialNumber: "AVL8877112",
    TypeApprovalAgency: "ARAI",
    TypeApprovalValidFrom: "Tue Feb 15 00:00:00 IST 2022",
    TypeApprovalValidUpto: "Mon Feb 15 00:00:00 IST 2032",
    ManufacturingYear: "2022",
    LambdaTestCapability: "true",
    RectificationDetails: "N/A",
    RectificationTypeAppNo: "",
    BsNorms: "BS-VI",
    BsNormsUptoDate: "",
    ExistingCalibFrom: "18/12/2025",
    ExistingCalibTo: "17/06/2026",
    NewCalibFrom: "19/06/2026",
    NewCalibTo: "18/12/2026",
    siteRemark: ""
  },
  {
    PucApplicationId: "KA260512U0000089",
    PucCentreName: "KAUSTUBH EMISSION POINT",
    Address1: "INNER RING ROAD, DOMLUR, BENGALURU",
    ApplicationDate: "2026-05-12 14:15:22.90124",
    PuCCentreCode: "KA0310884",
    ApplicantName: "ANANTH RAO",
    MobileNo: "9448012345",
    EmailId: "kaustubhpuc@outlook.com",
    ValidFrom: "18/05/2026",
    ValidUpto: "17/05/2029",
    AmcDate: "01/02/2026",
    AmcExpireDate: "31/01/2027",
    ManufacturerName: "Manatec Electronics Private Limited",
    ModelName: "FOX400B",
    TypeApprovalCertNo: "MNT/400B/2023",
    SerialNumber: "MN7744332",
    TypeApprovalAgency: "iCAT",
    TypeApprovalValidFrom: "Mon May 15 00:00:00 IST 2023",
    TypeApprovalValidUpto: "Sun May 14 00:00:00 IST 2028",
    ManufacturingYear: "2023",
    LambdaTestCapability: "true",
    RectificationDetails: "Optical bench cleaned",
    RectificationTypeAppNo: "REC/MNT/2026-01",
    BsNorms: "BS-VI",
    BsNormsUptoDate: "2026-05-12",
    ExistingCalibFrom: "11/11/2025",
    ExistingCalibTo: "10/05/2026",
    NewCalibFrom: "13/05/2026",
    NewCalibTo: "12/11/2026",
    siteRemark: ""
  },
  {
    PucApplicationId: "MH260601U0000233",
    PucCentreName: "SPEED AUTO POLLUTION CHECK",
    Address1: "WAGHLE ESTATE, THANE, MUMBAI",
    ApplicationDate: "2026-06-01 11:45:08.55412",
    PuCCentreCode: "MH0420115",
    ApplicantName: "VIKRAM SHINDE",
    MobileNo: "9820098765",
    EmailId: "speedpuc.thane@gmail.com",
    ValidFrom: "06/06/2026",
    ValidUpto: "05/06/2029",
    AmcDate: "20/12/2025",
    AmcExpireDate: "19/12/2026",
    ManufacturerName: "Netel (India) Limited.",
    ModelName: "NPM-M1",
    TypeApprovalCertNo: "NET/NPM/05-21",
    SerialNumber: "NTL998844",
    TypeApprovalAgency: "ARAI",
    TypeApprovalValidFrom: "Sat May 01 00:00:00 IST 2021",
    TypeApprovalValidUpto: "Fri Apr 30 00:00:00 IST 2026",
    ManufacturingYear: "2021",
    LambdaTestCapability: "false",
    RectificationDetails: "Gas probe replaced",
    RectificationTypeAppNo: "NET/REP/2026",
    BsNorms: "BS-IV",
    BsNormsUptoDate: "2026-06-01",
    ExistingCalibFrom: "30/11/2025",
    ExistingCalibTo: "30/05/2026",
    NewCalibFrom: "02/06/2026",
    NewCalibTo: "01/12/2026",
    siteRemark: ""
  },
  {
    PucApplicationId: "DL260420U0000195",
    PucCentreName: "CAPITAL EMISSION CENTRE",
    Address1: "BLOCK C, JANAKPURI, NEW DELHI",
    ApplicationDate: "2026-04-20 09:22:33.44125",
    PuCCentreCode: "DL0211559",
    ApplicantName: "HARPREET SINGH",
    MobileNo: "9810054321",
    EmailId: "capitalpuc@yahoo.com",
    ValidFrom: "26/04/2026",
    ValidUpto: "25/04/2029",
    AmcDate: "10/01/2026",
    AmcExpireDate: "09/01/2027",
    ManufacturerName: "Maruti Systems Pvt Ltd",
    ModelName: "GSM-300",
    TypeApprovalCertNo: "MSPL/TA/24-11",
    SerialNumber: "MS300-8812",
    TypeApprovalAgency: "VRDE",
    TypeApprovalValidFrom: "Mon Nov 11 00:00:00 IST 2024",
    TypeApprovalValidUpto: "Sun Nov 10 00:00:00 IST 2029",
    ManufacturingYear: "2024",
    LambdaTestCapability: "true",
    RectificationDetails: "N/A",
    RectificationTypeAppNo: "",
    BsNorms: "BS-VI",
    BsNormsUptoDate: "",
    ExistingCalibFrom: "19/10/2025",
    ExistingCalibTo: "18/04/2026",
    NewCalibFrom: "21/04/2026",
    NewCalibTo: "20/10/2026",
    siteRemark: ""
  },
  {
    PucApplicationId: "TN260315U0000512",
    PucCentreName: "CHENNANI POLLUTION TESTERS",
    Address1: "104, ANNA SALAI, CHENNAI",
    ApplicationDate: "2026-03-15 16:05:40.22154",
    PuCCentreCode: "TN0109443",
    ApplicantName: "K KARTHIK",
    MobileNo: "9444012345",
    EmailId: "chennaipuc@gmail.com",
    ValidFrom: "22/03/2026",
    ValidUpto: "21/03/2029",
    AmcDate: "05/11/2025",
    AmcExpireDate: "04/11/2026",
    ManufacturerName: "Manatec Electronics Private Limited",
    ModelName: "FOX400",
    TypeApprovalCertNo: "MAN/400/2022",
    SerialNumber: "MNTC66551",
    TypeApprovalAgency: "iCAT",
    TypeApprovalValidFrom: "Wed Jun 15 00:00:00 IST 2022",
    TypeApprovalValidUpto: "Tue Jun 14 00:00:00 IST 2027",
    ManufacturingYear: "2022",
    LambdaTestCapability: "true",
    RectificationDetails: "N/A",
    RectificationTypeAppNo: "",
    BsNorms: "BS-VI",
    BsNormsUptoDate: "",
    ExistingCalibFrom: "14/09/2025",
    ExistingCalibTo: "13/03/2026",
    NewCalibFrom: "16/03/2026",
    NewCalibTo: "15/09/2026",
    siteRemark: ""
  },
  {
    PucApplicationId: "UP260228U0000104",
    PucCentreName: "GANGA AUTO CARE",
    Address1: "SECTOR 62, NOIDA",
    ApplicationDate: "2026-02-28 13:12:11.90841",
    PuCCentreCode: "UP1605221",
    ApplicantName: "RAMESH YADAV",
    MobileNo: "9910011223",
    EmailId: "ganga.noida@gmail.com",
    ValidFrom: "05/03/2026",
    ValidUpto: "04/03/2029",
    AmcDate: "18/01/2026",
    AmcExpireDate: "17/01/2027",
    ManufacturerName: "AVL India Software Pvt. Ltd.",
    ModelName: "DIGAS 444N",
    TypeApprovalCertNo: "AVL/TA/2021/88",
    SerialNumber: "AVL9955443",
    TypeApprovalAgency: "ARAI",
    TypeApprovalValidFrom: "Fri Jan 15 00:00:00 IST 2021",
    TypeApprovalValidUpto: "Thu Jan 15 00:00:00 IST 2031",
    ManufacturingYear: "2021",
    LambdaTestCapability: "true",
    RectificationDetails: "Filter assembly replaced",
    RectificationTypeAppNo: "REC/AVL/2025-09",
    BsNorms: "BS-VI",
    BsNormsUptoDate: "2026-02-28",
    ExistingCalibFrom: "27/08/2025",
    ExistingCalibTo: "26/02/2026",
    NewCalibFrom: "01/03/2026",
    NewCalibTo: "31/08/2026",
    siteRemark: ""
  },
  {
    PucApplicationId: "TS260110U0000741",
    PucCentreName: "HYDERABAD EMISSION POINT",
    Address1: "HITECH CITY, MADHAPUR, HYDERABAD",
    ApplicationDate: "2026-01-10 10:45:18.00214",
    PuCCentreCode: "TS0914852",
    ApplicantName: "M REDDY",
    MobileNo: "9000012345",
    EmailId: "hydpucpoint@outlook.com",
    ValidFrom: "15/01/2026",
    ValidUpto: "14/01/2029",
    AmcDate: "01/12/2025",
    AmcExpireDate: "30/11/2026",
    ManufacturerName: "Netel (India) Limited.",
    ModelName: "NPM-M2",
    TypeApprovalCertNo: "NET/M2/09-23",
    SerialNumber: "NTL773322",
    TypeApprovalAgency: "ARAI",
    TypeApprovalValidFrom: "Fri Sep 15 00:00:00 IST 2023",
    TypeApprovalValidUpto: "Thu Sep 14 00:00:00 IST 2028",
    ManufacturingYear: "2023",
    LambdaTestCapability: "false",
    RectificationDetails: "N/A",
    RectificationTypeAppNo: "",
    BsNorms: "BS-IV",
    BsNormsUptoDate: "",
    ExistingCalibFrom: "09/07/2025",
    ExistingCalibTo: "08/01/2026",
    NewCalibFrom: "11/01/2026",
    NewCalibTo: "10/07/2026",
    siteRemark: ""
  },
  {
    PucApplicationId: "GJ260525U0000188",
    PucCentreName: "AMBAJI POLLUTION CHECK",
    Address1: "S G HIGHWAY, AHMEDABAD",
    ApplicationDate: "2026-05-25 15:30:44.71245",
    PuCCentreCode: "GJ0102774",
    ApplicantName: "HARDIK PATEL",
    MobileNo: "9924012345",
    EmailId: "ambajipuc@gmail.com",
    ValidFrom: "30/05/2026",
    ValidUpto: "29/05/2029",
    AmcDate: "14/02/2026",
    AmcExpireDate: "13/02/2027",
    ManufacturerName: "Maruti Systems Pvt Ltd",
    ModelName: "GSM-200",
    TypeApprovalCertNo: "MSPL/TA/09-24",
    SerialNumber: "MS200-7742",
    TypeApprovalAgency: "VRDE",
    TypeApprovalValidFrom: "Tue Sep 24 00:00:00 IST 2024",
    TypeApprovalValidUpto: "Mon Sep 24 00:00:00 IST 2029",
    ManufacturingYear: "2024",
    LambdaTestCapability: "true",
    RectificationDetails: "N/A",
    RectificationTypeAppNo: "",
    BsNorms: "BS-VI",
    BsNormsUptoDate: "",
    ExistingCalibFrom: "24/11/2025",
    ExistingCalibTo: "23/05/2026",
    NewCalibFrom: "26/05/2026",
    NewCalibTo: "25/11/2026",
    siteRemark: ""
  }
    ];
    const [showDocumentList, setShowDocumentList] = useState<boolean>(false);     
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedRecord, setSelectedRecord] = useState<CalibrationRecord | null>(null); 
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
            
            CalibrationApproveService(payload);
            handleCloseModal(); // Close modal after successful submission
        }
    };

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-4" id="issuePUCcol">
                <strong>Machine Callibration Pending List</strong>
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
                                    currentRows.map((row: CalibrationRecord, index: number) => (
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
                            <strong>{selectedRecord.PucCentreName} --Approve Calibration</strong>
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
                                        <th colSpan={4} className="bg-secondary text-white text-center">AMC Validity</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">AMC Date</th>
                                        <td>{selectedRecord.AmcDate}</td>
                                        <th className="bg-light">AMC Expire Date</th>
                                        <td>{selectedRecord.AmcExpireDate}</td>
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
                                        <th colSpan={4} className="bg-secondary text-white text-center">Existing Calibration Details</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Machine Calibration From Date</th>
                                        <td>{selectedRecord.ExistingCalibFrom}</td>
                                        <th className="bg-light">Machine Calibration To Date</th>
                                        <td>{selectedRecord.ExistingCalibTo}</td>
                                    </tr>

                                    <tr>
                                        <th colSpan={4} className="bg-secondary text-white text-center">New Calibration Details</th>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Machine Calibration From Date</th>
                                        <td>{selectedRecord.NewCalibFrom}</td>
                                        <th className="bg-light">Machine Calibration To Date</th>
                                        <td>{selectedRecord.NewCalibTo}</td>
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

export default MachineCalibrationApproval;