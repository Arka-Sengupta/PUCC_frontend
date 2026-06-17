import { useState, useEffect } from "react";
import Pagination from "../../../components/common/Pagination";
import "../../../assets/styles/dashboardmenu.css";
import { getPucCentersDetails } from "../../../services/menu/RTO/commonservice";
import { updatePaymentStatus } from "../../../services/menu/Payments/updatingPendingPayments";
import Swal from "sweetalert2";

interface PucCenterData {
  id?: string | number;
  centerId: string | number;
  centerName: string;
  address1: string;
  address2?: string;
  pincode: string | number;
  mobileNo: string;
  username: string;
  payment1Status?: string;
  payment1At?: string;
  createdAt?: string;
}

const FeeCollectMenu = () => {
  const [selectedRow, setSelectedRow] = useState<PucCenterData | null>(null);
  const [tableData, setTableData] = useState<PucCenterData[]>([]);
  const [currentPage, setcurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [filterStatus, setFilterStatus] = useState("PENDING");

  const [paymentMode, setPaymentMode] = useState("CASH");
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  

  const amount = 540;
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
      setLoading(true);

      const data = await getPucCentersDetails({
        page: currentPage - 1,
        size: rowsPerPage,
        status: filterStatus,
      });

      setTableData(data.content);
      setTotalPage(data.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, [currentPage, rowsPerPage, filterStatus]);

  const handleSubmitPayment = async () => {
    try {
      if (!selectedRow) return;

      setSubmitting(true);

      const payload = {
        payment1Status: "SUCCESS",
        amount1: amount,
        paymentMode1: paymentMode,
      };

      const res = await updatePaymentStatus(String(selectedRow.centerId), payload);
      Swal.fire({
        icon: "success",
        title: "Payment Successful",
        text: typeof res === 'string' ? res : "Payment status updated successfully.",
        confirmButtonColor: "#198754", 
      });

      setSelectedRow(null);

      // Refresh table 
      fetchData();

    } catch (err) {
      console.error(err);
      
      
      Swal.fire({
        icon: "error",
        title: "Payment Failed",
        text: "Something went wrong while processing the payment. Please try again.",
        confirmButtonColor: "#dc3545",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mt-4" id="card_comp">
      <div className="row justify-content-center">
        <div className="col-md-8">

          <h3 className="text-center mb-3">
            <strong>Fee Collection</strong>
          </h3>

          {/* FILTERS */}
          <div className="d-flex align-items-center gap-3 mb-3">
            <div>
              <strong>Payment Status</strong>
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  setcurrentPage(1);
                }}
              >
                <option value="ALL">All</option>
                <option value="SUCCESS">Success</option>
                <option value="REJECTED">Rejected</option>
                <option value="PENDING">Pending</option>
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
              </select>
            </div>
          </div>

          {/* TABLE */}
          <table className="table table-bordered text-center">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>PUCC Authorized name</th>
                <th>PUCC address</th>
                <th>Mobile Number</th>
                <th>User name</th>
                {filterStatus ==="SUCCESS"&& <th>Date of payment verification</th>}
                {filterStatus ==="PENDING"&& <th>Date of application</th>}
                {filterStatus ==="REJECTED"&& <th>Date of rejection</th>}
                {filterStatus === "PENDING" && <th>Action</th>}
                {filterStatus === "ALL" && <th>Status</th>}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6}>Loading...</td>
                </tr>
              ) : tableData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-muted">
                    No Data Found
                  </td>
                </tr>                
              ) : (
                tableData.map((row) => (
                  <tr key={row.id || row.centerId}>
                    <td>{row.centerId}</td>
                    <td>{row.centerName}</td>
                    <td>
                      {row.address1} {row.address2}, PIN:{row.pincode}
                    </td>
                    <td>{row.mobileNo}</td>
                    <td>{row.username}</td>
                    {filterStatus === "PENDING" &&(
                      <td>
                        {(console.log("Pending Date Status:", row.createdAt), null)}
                        {formatDate(row.createdAt)}
                      </td>
                    )}
                    {filterStatus === "SUCCESS" &&(
                      <td>
                        {(console.log("success Date Status:", row.payment1At), null)}
                        {formatDate(row.payment1At)}
                      </td>
                    )}
                        {filterStatus === "PENDING" && (
                          <td>
                            <button
                              className="btn btn-sm btn-secondary pagelink"
                              onClick={() => {
                                setSelectedRow(row);
                                setPaymentMode("CASH");
                              }}
                            >
                              Pay
                            </button>
                        </td>
                        )}
                      {filterStatus === "ALL" &&(
                        <td>
                          {(console.log("Row Status:", row.payment1Status), null)}
                          {row.payment1Status === "PENDING" && "Pending"}
                          {row.payment1Status === "SUCCESS" && "Approved"}
                          {row.payment1Status === "REJECTED" && "Rejected"}
                        </td>
                      )}

                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* MODAL */}
          {selectedRow && (
            <div
              className="overlay d-flex justify-content-center align-items-center"
              onClick={() => setSelectedRow(null)}
            >
              <div
                className="overlay-card card shadow-lg p-0"
                style={{ width: "500px", borderRadius: "10px" }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="card-header d-flex justify-content-between align-items-center">
                  <strong className="mb-0">Payment Details</strong>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => setSelectedRow(null)}
                  >
                    Close
                  </button>
                </div>

                {/* Body */}
                <div className="card-body">
                  {/* App ID */}
                  <div className="mb-3 text-center">
                    <small className="text-muted d-block">
                      PUC Application ID
                    </small>
                    <h5 className="text-primary">{selectedRow.centerId}</h5>
                  </div>
                  {/* Divider */}
                  <hr />
                  {/* Table */}
                  <table className="table table-bordered table-sm text-center">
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

                  {/* Amount */}
                  <p className="mb-3">
                    <strong>Amount to Pay:</strong> ₹{amount}
                  </p>

                  {/* Payment Mode */}
                  <div className="mb-4">
                    <strong className="d-block mb-2">Payment Mode:</strong>

                    <div className="form-check">
                      <input
                        type="radio"
                        name="paymentMode"
                        value="CASH"
                        className="form-check-input"
                        checked={paymentMode === "CASH"}
                        onChange={(e) => setPaymentMode(e.target.value)}
                      />
                      <label className="form-check-label">Cash</label>
                    </div>

                    <div className="form-check">
                      <input
                        type="radio"
                        name="paymentMode"
                        value="UPI"
                        className="form-check-input"
                        checked={paymentMode === "UPI"}
                        onChange={(e) => setPaymentMode(e.target.value)}
                      />
                      <label className="form-check-label">UPI</label>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    className="btn btn-success w-100 mb-4"
                    disabled={submitting}
                    onClick={handleSubmitPayment}
                  >
                    {submitting ? "Processing..." : "Submit Payment"}
                  </button>    
                </div>
              </div>
            </div>
          )}

          {/* PAGINATION */}
          <div className="d-flex justify-content-center">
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

export default FeeCollectMenu;