import { uploadDocuments } from "../../../services/landing/UploadDocumentService";
import React, { useRef, useState } from "react";
import Swal from "sweetalert2";

import "../../../assets/styles/upload-doc.css";

interface UploadedDocuments {
  [key: string]: File | null;
}

interface ErrorState {
  [key: string]: string;
}

const documentKeyMap: Record<string, string> = {
  "Id Proof of Applicant": "idProof",
  "Address Proof of Applicant": "addressProof",
  "Educational Qualification Certificate": "educationCertificate",
  "Equipment Invoice": "equipmentInvoice",
  "Calibration Certificate": "calibrationCertificate",
};

const UploadDocumentsComponent: React.FC = () => {
  const MAX_FILE_SIZE = 200 * 1024;

  const [applicationId, setApplicationId] = useState<string>("");

  const documentList: string[] = [
    "Id Proof of Applicant",
    "Address Proof of Applicant",
    "Educational Qualification Certificate",
    "Equipment Invoice",
    "Calibration Certificate",
  ];

  const [documents, setDocuments] = useState<UploadedDocuments>({});
  const [errors, setErrors] = useState<ErrorState>({});
  const fileInputRefs = useRef<HTMLInputElement[]>([]);

  // =========================
  // FILE HEADER VALIDATION (Magic Numbers)
  // =========================
  const validateFileSignature = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = (e) => {
        if (e.target?.readyState === FileReader.DONE) {
          const arr = new Uint8Array(e.target.result as ArrayBuffer);
          let header = "";
          for (let i = 0; i < arr.length; i++) {
            header += arr[i].toString(16).padStart(2, "0");
          }
          const hex = header.toUpperCase();

          // 1. PDF: Starts with %PDF (25 50 44 46)
          if (hex.startsWith("25504446")) return resolve(true);

          // 2. JPEG/JPG: Starts with FF D8 FF
          if (hex.startsWith("FFD8FF")) return resolve(true);

          // 3. PNG: Starts with 89 50 4E 47 (‰PNG)
          if (hex.startsWith("89504E47")) return resolve(true);

          // 4. WEBP: Starts with RIFF (52 49 46 46), bytes 8-11 are WEBP (57 45 42 50)
          if (hex.startsWith("52494646") && hex.substring(16, 24) === "57454250") {
            return resolve(true);
          }

          resolve(false); // Fails validation if it doesn't match any allowed format
        }
      };
      
      reader.onerror = () => resolve(false);
      
      // We only need the first 12 bytes to determine JPG, PNG, WEBP, and PDF
      reader.readAsArrayBuffer(file.slice(0, 12)); 
    });
  };

  // =========================
  // FILE CHANGE HANDLER
  // =========================

  const handleFileChange = async (docName: string, file: File | null): Promise<void> => {
    if (!file) return;

    let errorMsg = "";

    // 1. Check Size
    if (file.size > MAX_FILE_SIZE) {
      errorMsg = "File size must be less than 200KB";
    } else {
      // 2. Check File Signature (Headers)
      const isValidFormat = await validateFileSignature(file);
      if (!isValidFormat) {
        errorMsg = "Only PNG, JPG, JPEG, WEBP and PDF files are allowed.";
      }
    }

    if (errorMsg) {
      setErrors((prev) => ({
        ...prev,
        [docName]: errorMsg,
      }));

      setDocuments((prev) => ({
        ...prev,
        [docName]: null,
      }));

      return;
    }

    setErrors((prev) => ({
      ...prev,
      [docName]: "",
    }));

    setDocuments((prev) => ({
      ...prev,
      [docName]: file,
    }));
  };

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (
    e: React.MouseEvent<HTMLButtonElement>
  ): Promise<void> => {
    e.preventDefault();

    const newErrors: ErrorState = {};

    if (!applicationId.trim()) {
      newErrors.applicationId = "Application ID is required";
    }

    documentList.forEach((doc) => {
      if (!documents[doc]) {
        newErrors[doc] = "This document is required";
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      const formData = new FormData();

      Object.entries(documents).forEach(([docName, file]) => {
        if (file) {
          const key = documentKeyMap[docName];
          formData.append(key, file);
        }
      });

      Object.entries(documents).forEach(([docName, file]) => {
        if (file) {
          formData.append("files", file);
          formData.append("documentNames", docName);
        }
      });

      const response = await uploadDocuments(applicationId, formData);
      console.log("upload response : ", response.data);

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: response.data || "Documents uploaded successfully.",
        confirmButtonColor: "#198754",
      });

      handleReset();
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Upload Failed",
        text: "Failed to upload documents. Please try again later.",
        confirmButtonColor: "#dc3545", 
      });
    }
  };

  // =========================
  // RESET
  // =========================

  const handleReset = (): void => {
    setApplicationId("");
    setDocuments({});
    setErrors({});

    fileInputRefs.current.forEach((input) => {
      if (input) {
        input.value = "";
      }
    });
  };

  return (
    <div className="upload-page">
      <div className="container py-4">
        <div className="upload-card">
          {/* HEADER */}
          <div className="text-center mb-4">
            <h2 className="upload-title">Upload Documents</h2>
            <p className="upload-subtitle">
              Upload all required documents carefully
            </p>
          </div>

          {/* APPLICATION ID */}
          <div className="form-section">
            <div className="row justify-content-center">
              <div className="col-md-6">
                <label className="form-label">
                  Application ID
                  <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  className={`form-control text-center ${
                    errors.applicationId ? "is-invalid" : ""
                  }`}
                  placeholder="Enter Application ID"
                  value={applicationId}
                  onChange={(e) => setApplicationId(e.target.value)}
                />

                {errors.applicationId && (
                  <div className="invalid-feedback d-block">
                    {errors.applicationId}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* DOCUMENT SECTION */}
          <div className="form-section mt-4">
            <div className="section-title">Document Upload Section</div>

            <div className="section-body">
              {documentList.map((doc, index) => (
                <div key={index} className="upload-row">
                  <div className="row align-items-center">
                    <div className="col-md-4">
                      <label className="form-label">
                        {doc}
                        <span className="text-danger">*</span>
                      </label>
                    </div>

                    <div className="col-md-5">
                      <input
                        ref={(el) => {
                          if (el) {
                            fileInputRefs.current[index] = el;
                          }
                        }}
                        type="file"
                        className={`form-control ${
                          errors[doc] ? "is-invalid" : ""
                        }`}
                        accept=".png,.jpg,.jpeg,.webp,.pdf"
                        onChange={(e) =>
                          handleFileChange(doc, e.target.files?.[0] || null)
                        }
                      />

                      {errors[doc] && (
                        <div className="invalid-feedback d-block">
                          {errors[doc]}
                        </div>
                      )}
                    </div>

                    <div className="col-md-3">
                      {documents[doc] ? (
                        <span className="upload-success">✓ Ready to Upload</span>
                      ) : (
                        <span className="upload-pending">
                          Not Uploaded
                          <br />
                          <small>File size max 200KB allowed</small>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BUTTONS */}
          <div className="text-center mt-5">
            <button
              type="button"
              className="btn btn-success px-4 me-3"
              onClick={handleSubmit}
            >
              Submit Documents
            </button>

            <button
              type="button"
              className="btn btn-secondary px-4"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadDocumentsComponent;