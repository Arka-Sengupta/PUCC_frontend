import React, { useState } from "react";
import Pagination from "../../../components/common/Pagination";
import GSTApprovalService from "../../../services/menu/RTO/GSTApprovalService";

// Interfaces for Type Safety
interface PucCenter {
    PuCCenterCode: string;
    PucCenterName: string;
    AppType: string;
    ApplicantName: string;
    UserName: string;
    Add1: string;
    Add2: string;
    PinCode: string;
    MobileNo: string;
    Email: string;
    Remark: string;
    RequestDate: string;
    GSTNo:string;
}

interface Document {
    id: number;
    documentType: string;
    url: string;
    type: string;
    createdAt: string;
}

const GSTApproval: React.FC = () => {
    // Dummy Data for the main table
    const Data: PucCenter[] = [
        {
            PuCCenterCode: "WB0310439",
            PucCenterName: "TESTING CENTER",
            AppType: "New",
            ApplicantName: "DEMO PUC CENTER",
            UserName: "TEST_CENTER",
            Add1: "TEST ADDR 1",
            Add2: "TEST ADDR 2",
            PinCode: "700030",
            MobileNo: "9898989898",
            Email: "demo@gmail.com",
            Remark: "",
            RequestDate: "15/08/2026",
            GSTNo:"ABCD1234"
        },
        {
            PuCCenterCode: "WB02-0045",
            PucCenterName: "Green Check PUC",
            AppType: "Renewal",
            ApplicantName: "Rohan Das",
            UserName: "GREEN_CHK",
            Add1: "New Town Action Area 1",
            Add2: "Near DLF 1",
            PinCode: "700156",
            MobileNo: "9123456780",
            Email: "greenpuc@gmail.com",
            Remark: "Machine calibration pending.",
            RequestDate: "10/12/2026",
            GSTNo:"XYZA1234"
        },
        {
            PuCCenterCode: "WB0310439",
            PucCenterName: "TESTING CENTER",
            AppType: "New",
            ApplicantName: "DEMO PUC CENTER",
            UserName: "TEST_CENTER",
            Add1: "TEST ADDR 1",
            Add2: "TEST ADDR 2",
            PinCode: "700030",
            MobileNo: "9898989898",
            Email: "demo@gmail.com",
            Remark: "",
            RequestDate: "15/08/2026",
            GSTNo:"SDFG1234"
        },
        {
            PuCCenterCode: "WB02-0045",
            PucCenterName: "Green Check PUC",
            AppType: "Renewal",
            ApplicantName: "Rohan Das",
            UserName: "GREEN_CHK",
            Add1: "New Town Action Area 1",
            Add2: "Near DLF 1",
            PinCode: "700156",
            MobileNo: "9123456780",
            Email: "greenpuc@gmail.com",
            Remark: "Machine calibration pending.",
            RequestDate: "10/12/2026",
            GSTNo:"GHIJ6743"
        },
        {
            PuCCenterCode: "WB0310439",
            PucCenterName: "TESTING CENTER",
            AppType: "New",
            ApplicantName: "DEMO PUC CENTER",
            UserName: "TEST_CENTER",
            Add1: "TEST ADDR 1",
            Add2: "TEST ADDR 2",
            PinCode: "700030",
            MobileNo: "9898989898",
            Email: "demo@gmail.com",
            Remark: "",
            RequestDate: "15/08/2026",
            GSTNo:"PQRS1234"
        },
        {
            PuCCenterCode: "WB02-0045",
            PucCenterName: "Green Check PUC",
            AppType: "Renewal",
            ApplicantName: "Rohan Das",
            UserName: "GREEN_CHK",
            Add1: "New Town Action Area 1",
            Add2: "Near DLF 1",
            PinCode: "700156",
            MobileNo: "9123456780",
            Email: "greenpuc@gmail.com",
            Remark: "Machine calibration pending.",
            RequestDate: "10/12/2026",
            GSTNo:"MNOP1234"
        },
        {
            PuCCenterCode: "WB0310439",
            PucCenterName: "TESTING CENTER",
            AppType: "New",
            ApplicantName: "DEMO PUC CENTER",
            UserName: "TEST_CENTER",
            Add1: "TEST ADDR 1",
            Add2: "TEST ADDR 2",
            PinCode: "700030",
            MobileNo: "9898989898",
            Email: "demo@gmail.com",
            Remark: "",
            RequestDate: "15/08/2026",
            GSTNo:"ABCD1234"
        },
        {
            PuCCenterCode: "WB02-0045",
            PucCenterName: "Green Check PUC",
            AppType: "Renewal",
            ApplicantName: "Rohan Das",
            UserName: "GREEN_CHK",
            Add1: "New Town Action Area 1",
            Add2: "Near DLF 1",
            PinCode: "700156",
            MobileNo: "9123456780",
            Email: "greenpuc@gmail.com",
            Remark: "Machine calibration pending.",
            RequestDate: "10/12/2026",
            GSTNo:"MNOP1234"
        },
        {
            PuCCenterCode: "WB0310439",
            PucCenterName: "TESTING CENTER",
            AppType: "New",
            ApplicantName: "DEMO PUC CENTER",
            UserName: "TEST_CENTER",
            Add1: "TEST ADDR 1",
            Add2: "TEST ADDR 2",
            PinCode: "700030",
            MobileNo: "9898989898",
            Email: "demo@gmail.com",
            Remark: "",
            RequestDate: "15/08/2026",
            GSTNo:"JKLO1234"
        },
        {
            PuCCenterCode: "WB02-0045",
            PucCenterName: "Green Check PUC",
            AppType: "Renewal",
            ApplicantName: "Rohan Das",
            UserName: "GREEN_CHK",
            Add1: "New Town Action Area 1",
            Add2: "Near DLF 1",
            PinCode: "700156",
            MobileNo: "9123456780",
            Email: "greenpuc@gmail.com",
            Remark: "Machine calibration pending.",
            RequestDate: "10/12/2026",
            GSTNo:"MNOP1234"
        },
        {
            PuCCenterCode: "WB0310439",
            PucCenterName: "TESTING CENTER",
            AppType: "New",
            ApplicantName: "DEMO PUC CENTER",
            UserName: "TEST_CENTER",
            Add1: "TEST ADDR 1",
            Add2: "TEST ADDR 2",
            PinCode: "700030",
            MobileNo: "9898989898",
            Email: "demo@gmail.com",
            Remark: "",
            RequestDate: "15/08/2026",
            GSTNo:"JKLO1234"
        },
        {
            PuCCenterCode: "WB02-0045",
            PucCenterName: "Green Check PUC",
            AppType: "Renewal",
            ApplicantName: "Rohan Das",
            UserName: "GREEN_CHK",
            Add1: "New Town Action Area 1",
            Add2: "Near DLF 1",
            PinCode: "700156",
            MobileNo: "9123456780",
            Email: "greenpuc@gmail.com",
            Remark: "Machine calibration pending.",
            RequestDate: "10/12/2026",
            GSTNo:"JKLO1234"
        },
    ];

    // Dummy Data for the Inner Document Modal
    const dummyDocuments: Document[] = [];

    // State Management
    const [currentPage, setCurrentPage] = useState<number>(1);
    
    // Modal States
    const [selectedCenter, setSelectedCenter] = useState<PucCenter | null>(null); 
    const [showDocumentList, setShowDocumentList] = useState<boolean>(false);     
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);            
    const [previewType, setPreviewType] = useState<string>("");
    
    // Form State
    const [GstRemark, setGstRemark] = useState<string>("");

    const rowsPerPage = 5;
    const lastRowIndex = currentPage * rowsPerPage;
    const firstRowIndex = lastRowIndex - rowsPerPage;
    const currentRows = Data.slice(firstRowIndex, lastRowIndex);
    const totalPage = Math.ceil(Data.length / rowsPerPage);

    // Handlers to properly close nested modals and clear state
    const handleCloseModal1 = () => {
        setSelectedCenter(null);
        setShowDocumentList(false);
        setPreviewUrl(null);
        setGstRemark(""); // Clear remarks when closing
    };

    const handleCloseModal2 = () => {
        setShowDocumentList(false);
        setPreviewUrl(null);
    };

    const handleCloseModal3 = () => {
        setPreviewUrl(null);
        setPreviewType("");
    };

    // UPDATED: Include the remark state in the payload before passing it to the service
    const handleSubmit = () => {
        if (selectedCenter) {
            const payload = {
                ...selectedCenter,
                Remark: GstRemark
            };
            GSTApprovalService(payload);
        }
    };

    return (
        <div className="container mt-4" id="card_comp">
            <h4 className="mb-4" id="issuePUCcol">
                <strong>GST Approval</strong>
            </h4>
            
            <div className="bg-white p-4 rounded-3 shadow-sm border">
                
                <div className="row justify-content-center">
                    <div className="col-md-12">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle text-center border">
                                <thead className="table-light align-middle">
                                    <tr>
                                        <th>PUCC Center Code</th>
                                        <th>PUCC Authorised Name</th>
                                        <th>PUCC Address</th>
                                        <th>GST No.</th>
                                        <th>Valid Upto</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentRows.length > 0 ? (
                                        currentRows.map((row: PucCenter, index: number) => (
                                            <tr key={index}>
                                                <td>
                                                    <span className="d-block fw-bold">{row.PuCCenterCode}</span>
                                                </td>
                                                <td>{row.PucCenterName}</td>
                                                <td>{row.Add1}</td>
                                                <td>{row.GSTNo}</td>
                                                <td>{row.RequestDate}</td>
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

            {/* FIRST MODAL (PUC Center Details) - Z-Index 1050 */}
            {selectedCenter && (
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
                            <strong>GST Approval</strong>
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={handleCloseModal1}
                            >
                                Close
                            </button>
                        </div>
                        <div className="card-body">
                            <div className="mb-4">
                                <strong className="text-muted">PUC Centre Code:</strong>
                                <h4 className="text-primary mt-1">
                                    {selectedCenter.PuCCenterCode}
                                </h4>
                            </div>
                            <div className="mb-4">
                                <strong className="text-muted">GST No.:</strong>
                                <h4 className="text-primary mt-1">
                                    {selectedCenter.GSTNo}
                                </h4>
                            </div>

                            {/* TABULAR DATA */}
                            <table className="table table-bordered table-sm mb-4">
                                <tbody>
                                    <tr>
                                        <th className="bg-light w-50">PUCC Authorized Name</th>
                                        <td>{selectedCenter.PucCenterName}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Applicant Name</th>
                                        <td>{selectedCenter.ApplicantName}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">User Name</th>
                                        <td>{selectedCenter.UserName}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Application Type</th>
                                        <td>{selectedCenter.AppType}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Address</th>
                                        <td>{selectedCenter.Add1} {selectedCenter.Add2}, PIN:{selectedCenter.PinCode}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Mobile Number</th>
                                        <td>{selectedCenter.MobileNo}</td>
                                    </tr>
                                    <tr>
                                        <th className="bg-light">Email ID</th>
                                        <td>{selectedCenter.Email}</td>
                                    </tr>
                                </tbody>
                            </table>

                            <div className="d-flex flex-column gap-2 mb-4">
                                <button
                                    className="btn btn-sm btn-secondary w-100"
                                    onClick={() => setShowDocumentList(true)}
                                >
                                    View Document List
                                </button>
                            </div>

                            <div className="mb-3 mt-4">
                                <div className="remark text-center mt-3">
                                    <strong>GST Verification Remark</strong>
                                </div>
                                <div className="form-group mt-2">
                                    <textarea
                                        className="form-control"
                                        id="blockRemarkTextarea"
                                        placeholder="Enter Remarks for GST verification"
                                        value={GstRemark}
                                        onChange={(e) => setGstRemark(e.target.value)}
                                        rows={3}
                                    ></textarea>
                                </div>
                                <br />
                                <div className="d-flex align-items-center gap-2 justify-content-center">
                                    {/* UPDATED: Call handleSubmit before handleCloseModal1 */}
                                    <button
                                        type="button"
                                        className="btn btn-outline-success"
                                        onClick={() => {
                                            alert("GST Approved");
                                            handleSubmit();
                                            handleCloseModal1();
                                        }}
                                    >
                                        Approve User
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        onClick={() => {
                                            alert("GST Rejected");
                                            handleSubmit();
                                            handleCloseModal1();
                                        }}
                                    >
                                        Reject User
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* SECOND MODAL (Document List Viewer) - Z-Index 1060 */}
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
                            <h5 className="mb-3">Documents for {selectedCenter?.PucCenterName}</h5>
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
                                        {dummyDocuments.map((doc) => (
                                            <tr key={doc.id}>
                                                <td>{doc.documentType}</td>
                                                <td>{new Date(doc.createdAt).toLocaleString()}</td>
                                                <td>
                                                    <button
                                                        className="btn btn-sm btn-secondary"
                                                        onClick={() => {
                                                            setPreviewUrl(doc.url);
                                                            setPreviewType(doc.type);
                                                        }}
                                                    >
                                                        View File
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* THIRD MODAL (Actual File Preview) - Z-Index 1080 */}
            {previewUrl && (
                <div
                    className="overlay d-flex justify-content-center align-items-center"
                    style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.8)", zIndex: 1080 }}
                    onClick={handleCloseModal3}
                >
                    <div
                        className="overlay-card bg-white shadow-lg border rounded"
                        style={{ width: "95%", maxWidth: "900px", maxHeight: "95vh", overflowY: "auto" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="card-header d-flex justify-content-between align-items-center bg-dark text-white p-3">
                            <strong className="fs-5">File Preview</strong>
                            <button className="btn btn-sm btn-danger" onClick={handleCloseModal3}>Close Preview</button>
                        </div>
                        <div className="card-body text-center p-0 bg-light d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
                            {previewType.startsWith("image/") ? (
                                <img
                                    src={previewUrl}
                                    alt="Document Preview"
                                    style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", padding: "10px" }}
                                />
                            ) : (
                                <iframe
                                    src={previewUrl}
                                    width="100%"
                                    height="600px"
                                    title="Document Preview"
                                    style={{ border: "none" }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GSTApproval;