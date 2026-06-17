import "../../../assets/styles/dashboardmenu.css";
import { useLocation } from "react-router-dom";
import { payPuc } from "../../../services/menu/PUCC_center/PayPucService";
import { useState, useEffect } from "react";
import { getPucCentersDetails } from "../../../services/menu/RTO/commonservice";
import { 
  issueVehicleCertificate, 
  downloadPucCertificate 
} from "../../../services/menu/PUCC_center/issueVehicleCertificate";
import Swal from "sweetalert2"; 

const IssuePuc = () => {
  const [centerData, setCenterData] = useState<any>(null);
  const [paid, setPaid] = useState(false);
  const [issue, setIssue] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);
  const location = useLocation();
  const vehicleData = location.state?.vehicleData;
  const vehicleNumber = location.state?.vehicleNumber;

  useEffect(() => {
    const fetchCenter = async () => {
      try {
        const res = await getPucCentersDetails({
          page: 0,
          size: 100,
          status: "APPROVED",
        });

        const center = res.content.find(
          (item: any) => item.pucCenterCode === sessionStorage.getItem("pucCenterCode")
        );

        setCenterData(center);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCenter();
  }, []);

  const handlePayment = async () => {
    try {
      const res = await payPuc(vehicleNumber, vehicleData?.id);
      console.log("Payment Response:", res);
      
      Swal.fire({
        icon: "success",
        title: "Payment Successful",
        text: typeof res === 'string' ? res : "Payment processed successfully.",
        confirmButtonColor: "#198754",
      });
      
      setPaid(true); //enables the issue cert button
    } catch (e) {
      console.error(e);
      Swal.fire({
        icon: "error",
        title: "Payment Error",
        text: "Something went wrong while processing the payment.",
        confirmButtonColor: "#dc3545",
      });
    }
  };

  const handleIssue = async () => {
    const storedUsername = sessionStorage.getItem("username") || "";

    const payload = {
      username: storedUsername,
      vehicleNumber: vehicleNumber || "",
      mobileNumber: vehicleData?.mobileNumber || "",
      category: vehicleData?.category || "",
      norms: vehicleData?.norms || "",
      manufacturingYear: Number(vehicleData?.manufacturingYear) || 0,
      make: vehicleData?.make || "",
      model: vehicleData?.model || "",
      registrationDate: vehicleData?.registrationDate || "",
      fuel: vehicleData?.fuel || "",
      manufacturingMonth: String(vehicleData?.manufacturingMonth || ""),
      validFrom: vehicleData?.validFrom || "",
      validTo: vehicleData?.validTo || "",
      centerId: String(vehicleData?.centerId || ""),
      pucCenterCode: String(centerData?.pucCenterCode || "")
    };

    try {
      const res = await issueVehicleCertificate(payload, vehicleData?.id);
      console.log("Certificate Issued:", res);

      setIssue(true);
      setSuccessData(res);
      
      Swal.fire({
        icon: "success",
        title: "Certificate Issued",
        text: "The PUC certificate has been successfully issued.",
        confirmButtonColor: "#198754",
      });
    } catch (e) {
      console.error("Issue failed:", e);
      Swal.fire({
        icon: "error",
        title: "Issue Failed",
        text: "Failed to issue certificate.",
        confirmButtonColor: "#dc3545",
      });
    }
  };

  // Handler to download and open the blob URL
  const handleDownloadCertificate = async () => {
    if (!vehicleNumber || !vehicleData?.id) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Missing vehicle information to download certificate.",
        confirmButtonColor: "#ffc107",
      });
      return;
    }

    try {
      const response = await downloadPucCertificate(vehicleNumber, vehicleData.id);

      const contentType =
        (response.headers && response.headers["content-type"]
          ? String(response.headers["content-type"])
          : undefined) || "application/pdf";

      const blob = new Blob([response.data], { type: contentType });
      const url = window.URL.createObjectURL(blob);

      // Opens the PDF/Image in a new browser tab
      window.open(url, "_blank");

    } catch (error) {
      console.error("Error fetching the certificate blob:", error);
      Swal.fire({
        icon: "error",
        title: "Download Failed",
        text: "Failed to fetch document.",
        confirmButtonColor: "#dc3545",
      });
    }
  };

  const maskMobile = (mobile?: string) => {
    if (!mobile) return "";
    return mobile.slice(0, -4).replace(/./g, "*") + mobile.slice(-4);
  };

  return (
    <div className="container mt-4" id="card_comp">
      <div className="text-center">
        <h4><strong>Issue PUC</strong></h4>
      </div>

      {/* Vehicle Number */}
      <div className="row mb-3">
        <div className="col-md-4">
          <label>Vehicle Number</label><span className="text-danger ms-1"> *</span>
          <input className="form-control" disabled value={vehicleNumber} />
        </div>
      </div>

      {/* Mobile */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <label>Mobile Number </label><span className="text-danger ms-1">*</span>
        <h6>{maskMobile(vehicleData?.mobileNumber)}</h6>
      </div>

      {/* VEHICLE DETAILS */}
      <div className="row g-3">
        <div className="col-md-4">
          <label>Category</label>
          <input className="form-control" disabled value={vehicleData?.category} />

          <label className="mt-2">Norms</label>
          <input className="form-control" disabled value={vehicleData?.norms} />

          <label className="mt-2">Manufacturing Year</label>
          <input className="form-control" disabled value={vehicleData?.manufacturingYear} />
        </div>

        <div className="col-md-4">
          <label>Make</label>
          <input className="form-control" disabled value={vehicleData?.make} />

          <label className="mt-2">Registration Date</label>
          <input className="form-control" disabled value={vehicleData?.registrationDate} />

          <label className="mt-2">Manufacturing Month</label>
          <input className="form-control" disabled value={vehicleData?.manufacturingMonth} />
        </div>

        <div className="col-md-4">
          <label>Model</label>
          <input className="form-control" disabled value={vehicleData?.model} />

          <label className="mt-2">Fuel</label>
          <input className="form-control" disabled value={vehicleData?.fuel} />
        </div>
      </div>

      {/* EXISTING PUC */}
      <div className="mt-4">
        <h6><strong>Existing PUC Details:</strong></h6>
        <div className="row g-3">
          <div className="col-md-4">
            <label>From</label>
            <input className="form-control" disabled value={vehicleData?.validFrom} />
          </div>

          <div className="col-md-4">
            <label>To</label>
            <input className="form-control" disabled value={vehicleData?.validTo} />
          </div>
        </div>
      </div>

      {/* FEES */}
      <div className="mt-4 row g-3">
        <div className="col-md-4">
          <label>Fee Without GST</label>
          <input className="form-control" disabled value="100" />
        </div>

        <div className="col-md-4">
          <label>CGST (%)</label>
          <input className="form-control" disabled value="9.00" />
        </div>

        <div className="col-md-4">
          <label>SGST (%)</label>
          <input className="form-control" disabled value="9.00" />
        </div>

        <div className="col-md-4">
          <label>Total Fee</label>
          <input className="form-control fw-bold" disabled value="118.00" />
        </div>

        
        <div className="d-flex gap-2 mt-3 mb-4">
          <button 
            className="btn btn-outline-success" 
            onClick={handlePayment}
            disabled={paid} 
          >
            {paid ? "Paid" : "Pay"}
          </button>

          <button
            className="btn btn-outline-secondary"
            onClick={handleIssue}
            disabled={!paid}
          >
            Issue Certificate
          </button>
        </div>

        {/* SUCCESS MESSAGE & DOWNLOAD */}
        {successData && (
          <div className="alert alert-success text-center mt-3">
            <div>
              <strong>{successData.status || "Certificate Issued Successfully!"}</strong>
            </div>

            <div className="mt-2">
              <button 
                className="btn btn-secondary btn-sm"
                onClick={handleDownloadCertificate}
              >
                Download PUC Certificate
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IssuePuc;