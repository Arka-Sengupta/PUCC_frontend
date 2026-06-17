import { useState, useEffect } from "react";
import Pagination from "../../../components/common/Pagination";
import "../../../assets/styles/dashboardmenu.css";
import { getPucCentersDetails } from "../../../services/menu/RTO/commonservice";
import { approveUsers } from "../../../services/menu/RTO/approvalServices";
import { getDocumentsByCenterId } from "../../../services/menu/RTO/DocVerInnerMenu";
import { downloadCenterCertificate } from "../../../services/menu/Download/downloadCertificateService";
import { downloadAttachment } from "../../../services/menu/Download/downloadAttachmentService";
import { href, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
const ApproveUserMenu = () => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewType, setPreviewType] = useState<string>(""); // image/pdf
  // Tracks individual document verification statuses
  const [docStatuses, setDocStatuses] = useState<Record<number, string>>({});
  const [documents, setDocuments] = useState<any[]>([]);
  const [selectedselectedRow, setSelectedselectedRow] = useState<any | null>(null);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [remark, setRemark] = useState("");
  const [verificationStatus, setVerificationStatus] = useState("");
  const [selectedRow, setSelectedRow] = useState<any | null>(null);
  const [tableData, setTableData] = useState<any[]>([]);
  const [currentPage, setcurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [filterStatus, setFilterStatus] = useState("PENDING");
  const location = useLocation();
  const vehicleData = location.state?.vehicleData;
  const [centerId, setCenterId] = useState<string>("");
  useEffect(() => {
    const storedCenterCode = sessionStorage.getItem("pucCenterCode");
    console.log(storedCenterCode);
    if (storedCenterCode) {
      setCenterId(storedCenterCode);
    } else {
      console.warn("No PUC Center Code found in sessionStorage");
    }
  }, []);
  const formatDate = (dateString?: string) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };
  const fetchData = async () => {
    try {
      const data = await getPucCentersDetails({
        page: currentPage - 1,
        size: rowsPerPage,
        status: filterStatus,
      });
      setTableData(data.content);
      setTotalPage(data.totalPages);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, rowsPerPage, filterStatus]);
  // ========================================================
  // AUTO-COMPUTE OUTER MODAL STATUS BASED ON INNER MODAL
  // ========================================================
  useEffect(() => {
    if (documents.length === 0) return;
    let hasRejected = false;
    let allApproved = true;
    documents.forEach((doc) => {
      const status = docStatuses[doc.id];
      if (status === "REJECTED") {
        hasRejected = true;
      }
      if (status !== "APPROVED") {
        allApproved = false;
      }
    });
    if (hasRejected) {
      setVerificationStatus("REJECTED");
    } else if (allApproved) {
      setVerificationStatus("APPROVED");
    } else {
      setVerificationStatus("");
    }
  }, [docStatuses, documents]);
  const handleDocStatusChange = (docId: number, status: string) => {
    setDocStatuses((prev) => ({
      ...prev,
      [docId]: status,
    }));
  };
  const handleCloseOuterModal = () => {
    setSelectedRow(null);
    setVerificationStatus("");
    setRemark("");
    setDocStatuses({});
    setDocuments([]);
  };
  const openCertificate = async (centerCode: string) => {
    try {
      const response = await downloadCenterCertificate(centerCode);
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      window.open(url, "_blank");
    } catch (error) {
      console.error("Error opening PDF:", error);
    }
  };
  const openAttachment = async (id: number) => {
    try {
      const response = await downloadAttachment(id);
      const contentType =
        (response.headers && response.headers["content-type"]
          ? String(response.headers["content-type"])
          : undefined) || "application/pdf";
      const blob = new Blob([response.data], {
        type: contentType,
      });
      const url = window.URL.createObjectURL(blob);
      setPreviewUrl(url);
      setPreviewType(contentType);
    } catch (error) {
      console.error("Error opening attachment:", error);
      Swal.fire({
        icon: "error",
        title: "Download Failed",
        text: "Failed to open document.",
        confirmButtonColor: "#dc3545",
      });
    }
  };
  const handleSubmitVerification = async () => {
    if (!verificationStatus) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please verify all documents in the Document Viewer first to approve or reject the user.",
        confirmButtonColor: "#ffc107",
      });
      return;
    }
    if (!remark.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please write Remarks",
        confirmButtonColor: "#ffc107",
      });
      return;
    }
    try {
      const payload = {
        approveStatus: verificationStatus,
        approvedRemark: remark,
        approvedBy: Number(sessionStorage.getItem("user")) || 0,
      };
      const res = await approveUsers(selectedRow.centerId, payload);
      Swal.fire({
        icon: "success",
        title: "Success",
        text: typeof res === 'string' ? res : "User approved successfully.",
        confirmButtonColor: "#198754",
      });
      fetchData();
      //resetting
      handleCloseOuterModal();
    } catch (e) {
      console.error(e);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Some error occurred!",
        confirmButtonColor: "#dc3545",
      });
    }
  };
  return (
    <div className="container mt-4" id="card_comp">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h3 className="text-center mb-3">
            <strong>Approve PUCC User</strong>
          </h3>
          <div className="d-flex align-items-center gap-3 mb-3">
            <div>
              <strong>Verification Status</strong>
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  setcurrentPage(1);
                }}
              >
                <option value="ALL">All</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
                <option value="PENDING">Pending</option>
                {/* <option value="SUSPEND">Suspend</option>
                <option value="MERGE">Merge</option> */}
              </select>
            </div>
            <div>
              <strong>Rows</strong>
              <select
                className="form-select"
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setcurrentPage(1);
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                {/* <option value={20}>20</option> */}
              </select>
            </div>
          </div>
          <table className="table table-bordered text-center">
            <thead>
            <tr>
              {filterStatus === "PENDING" && <th>Application ID </th>}
              {filterStatus === "APPROVED" && <th>Puc Center Code </th>}
              <th>PUCC Authorized name</th>
              <th>PUCC address</th>
              <th>User name</th>
              {filterStatus === "PENDING" && <th>Date of 2nd Payment</th>}
              {filterStatus === "APPROVED" && <th>Date of Centre Approval</th>}
              {filterStatus === "PENDING" && <th>Action</th>}
              {filterStatus === "APPROVED" && <th>Download Certificate</th>}
              {filterStatus === "ALL" && <th>Status</th>}
            </tr>
            </thead>
            <tbody>
              {tableData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-muted">
                    No Data Found
                  </td>
                </tr>
              ) : (
                tableData.map((row) => (
                  <tr key={row.id}>
                    {/* <td>{row.centerId}</td> */}
                    {filterStatus === "PENDING" && <td>{row.centerId}</td>}
                    {filterStatus === "APPROVED" && (
                      <td>{row.pucCenterCode}</td>
                    )}
                    <td>{row.centerName}</td>
                    <td>
                      {row.address1} {row.address2}, PIN:{row.pincode}
                    </td>
                    {/* <td>{row.mobileNo}</td> */}
                    <td>{row.username}</td>
                    {filterStatus === "PENDING"&&(
                      <td>
                        {formatDate(row.payment2At)}
                      </td>
                    )}
                    {filterStatus === "APPROVED"&&(
                      <td>
                        {formatDate(row.approvedAt)}
                      </td>
                    )}
                    
                    {filterStatus === "PENDING" && (
                      <td>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            handleCloseOuterModal(); // Reset state before opening
                            setSelectedRow(row);
                          }}
                        >
                          approve
                        </button>
                      </td>
                    )}
                    
                    {filterStatus === "APPROVED" && (
                      <td>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => openCertificate(row.pucCenterCode)}
                        >
                          download
                        </button>
                      </td>
                    )}
                    {/* {filterStatus === "ALL" &&(
                        <td>
                          {row.status === "PENDING" && <span className="badge bg-warning text-dark">Pending</span>}
                          {row.status === "APPROVED" && <span className="badge bg-success">Pending</span>}
                          {row.status === "REJECTED" && <span className="badge bg-danger">Pending</span>}
                        </td>
                      )} */}
                      {filterStatus === "ALL" && (
                      <td>
                        {row.approveStatus === "PENDING" && "Pending"
                        }

                        {row.approveStatus === "APPROVED" && "Approved"
                        }

                        {row.approveStatus === "REJECTED" && 
                            "Rejected"
                         }
                      </td>
                    )}
                  </tr>
                ))
              )}
              
            </tbody>
          </table>
          {/* FIRST MODAL (User Approval Details) - Base Modal */}
          {selectedRow && (
            <div
              className="overlay"
              style={{ zIndex: 1050 }}
              onClick={handleCloseOuterModal}
            >
              <div
                className="overlay-card card shadow-lg"
                style={{
                  width: "90%",
                  maxWidth: "600px",
                  maxHeight: "90vh",
                  overflowY: "auto"
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="card-header d-flex justify-content-between align-items-center">
                  <strong>User Approval Details</strong>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={handleCloseOuterModal}
                  >
                    Close
                  </button>
                </div>
                <div className="card-body">
                  <div className="mb-4">
                    <strong className="text-muted">PUC Application ID:</strong>
                    <h4 className="text-primary mt-1">
                      {selectedRow.centerId}
                    </h4>
                  </div>
                  {/* TABULAR DATA */}
                  <table className="table table-bordered table-sm mb-4">
                    <tbody>
                      <tr>
                        <th className="bg-light w-50">PUCC Authorized Name</th>
                        <td>{selectedRow.centerName}</td>
                      </tr>
                      <tr>
                        <th className="bg-light">User Name</th>
                        <td>{selectedRow.username}</td>
                      </tr>
                      <tr>
                        <th className="bg-light">Mobile Number</th>
                        <td>{selectedRow.mobileNo}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="d-flex gap-2">
                    {/*ONCLICK HANDLER */}
                    <button
                      className="btn btn-sm btn-secondary w-100"
                      onClick={async () => {
                        setSelectedselectedRow(selectedRow);
                        setLoadingDocs(true);
                        try {
                          const docs = await getDocumentsByCenterId(
                            selectedRow.centerId
                          );
                          setDocuments(docs);
                        } catch (err) {
                          console.error(err);
                          setDocuments([]);
                        } finally {
                          setLoadingDocs(false);
                        }
                      }}
                    >
                      View Document List
                    </button>
                  </div>
                  <div className="mb-3 mt-4">
                    <strong>User Approval Status:</strong>
                    <div className="form-check mt-2">
                      <input
                        type="radio"
                        name="verificationStatus"
                        value="APPROVED"
                        className="form-check-input approved-radio"
                        checked={verificationStatus === "APPROVED"}
                        disabled={verificationStatus !== "APPROVED"} // Enabled only if APPROVED
                        readOnly
                      />
                      <label
                        className={`form-check-label fw-bold ${verificationStatus === 'APPROVED' ? null : 'text-muted'}`}
                      >
                        Approved
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        type="radio"
                        name="verificationStatus"
                        value="REJECTED"
                        className="form-check-input rejected-radio"
                        checked={verificationStatus === "REJECTED"}
                        disabled={verificationStatus !== "REJECTED"} // Enabled only if REJECTED
                        readOnly
                      />
                      <label
                        className={`form-check-label fw-bold ${verificationStatus === 'REJECTED' ? null : 'text-muted'}`}
                      >
                        Rejected
                      </label>
                    </div>
                    <div className="remark text-center mt-3">
                      <strong>User Approval Remark</strong>
                    </div>
                    <div className="form-group mt-2">
                      <textarea
                        className="form-control"
                        id="exampleFormControlTextarea1"
                        placeholder="Enter Remarks"
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)}
                        rows={3}
                      ></textarea>
                    </div>
                    <br />
                    <div className="d-flex align-items-center justify-content-center">
                      <button
                        type="button"
                        className="btn btn-outline-success"
                        onClick={handleSubmitVerification}
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* SECOND MODAL (View Document List) - Sits above First Modal */}
          {selectedselectedRow && (
            <div
              className="overlay"
              style={{ zIndex: 1060 }}
              onClick={() => setSelectedselectedRow(null)}
            >
              <div
                className="overlay-card card shadow-lg"
                style={{
                  width: "90%",
                  maxWidth: "900px",
                  maxHeight: "90vh",
                  overflowY: "auto"
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="card-header d-flex justify-content-between align-items-center">
                  <strong>Document Viewer</strong>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => setSelectedselectedRow(null)}
                  >
                    Close
                  </button>
                </div>
                <div className="card-body text-center">
                  <h5 className="mb-3">
                    Documents for {selectedselectedRow.centerName}
                  </h5>
                  {/*DOCUMENT HOLDER*/}
                  <div
                    className="bg-light border p-3"
                    style={{ minHeight: "400px", overflowY: "auto" }}
                  >
                    {loadingDocs ? (
                      <p>Loading documents...</p>
                    ) : documents.length === 0 ? (
                      <p className="text-muted">No Documents Found</p>
                    ) : (
                      <table className="table table-bordered table-sm align-middle">
                        <thead>
                          <tr>
                            <th>Document Type</th>
                            <th>File</th>
                            <th>Created At</th>
                            <th>Verification Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {documents.map((doc) => (
                            <tr key={doc.id}>
                              <td>{doc.documentType}</td>
                              <td>
                                <button
                                  className="btn btn-sm btn-secondary"
                                  onClick={() => openAttachment(doc.id)}
                                >
                                  View File
                                </button>
                              </td>
                              <td>
                                {new Date(doc.createdAt).toLocaleString()}
                              </td>
                              {/* Inner Modal Verification Options */}
                              <td>
                                <div className="d-flex gap-3 justify-content-center">
                                  <div className="form-check mb-0">
                                    <input
                                      type="radio"
                                      name={`docStatus_${doc.id}`}
                                      className="form-check-input approved-radio"
                                      checked={docStatuses[doc.id] === "APPROVED"}
                                      onChange={() => handleDocStatusChange(doc.id, "APPROVED")}
                                    />
                                    <label className="form-check-label fw-bold">Approve</label>
                                  </div>
                                  <div className="form-check mb-0">
                                    <input
                                      type="radio"
                                      name={`docStatus_${doc.id}`}
                                      className="form-check-input rejected-radio"
                                      checked={docStatuses[doc.id] === "REJECTED"}
                                      onChange={() => handleDocStatusChange(doc.id, "REJECTED")}
                                    />
                                    <label className="form-check-label fw-bold">Reject</label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* THIRD MODAL (Actual File Preview) - Sits above ALL other Modals */}
          {previewUrl && (
            <div
              className="overlay"
              style={{ zIndex: 1080 }}
              onClick={() => {
                setPreviewUrl(null);
                setPreviewType("");
              }}
            >
              <div
                className="overlay-card card shadow-lg"
                style={{
                  width: "95%",
                  maxWidth: "900px",
                  maxHeight: "95vh",
                  overflowY: "auto"
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="card-header d-flex justify-content-between align-items-center">
                  <strong>File Preview</strong>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => {
                      setPreviewUrl(null);
                      setPreviewType("");
                    }}
                  >
                    Close Preview
                  </button>
                </div>
                <div className="card-body text-center p-0">
                  {previewType.startsWith("image/") ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain" }}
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
          <div className="d-flex justify-content-center mt-3">
            <Pagination
              currentPage={currentPage}
              setCurrentPage={setcurrentPage}
              totalPage={totalPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default ApproveUserMenu;