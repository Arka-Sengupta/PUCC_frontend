import React, { useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import * as bootstrap from "bootstrap";

import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../../assets/styles/login.css";
import { loginUser, type LoginRequest } from "../../services/landing/loginservice";
import { Label } from "recharts";

// =========================
// TYPES
// =========================

interface LoginModalProps {
  onLoginSuccess?: (user: LoggedInUser) => void;
}

export interface LoggedInUser {
  id: number;
  username: string;
  role: string;
  token: string;
  isLoggedIn: boolean;
  pucCenterCode: string;
}

// =========================
// ROLE OPTIONS
// =========================

const ROLE_OPTIONS = [
  { value: "ADMIN", label: "Admin" },
  { value: "CASHIER", label: "Cashier" },
  { value: "PCB_VERIFIER", label: "PCB Verifier" },
  { value: "SITE_VERIFIER", label: "Site Verifier" },
  { value: "PUC_CENTER_USER", label: "PUC Center User" },
  { value: "PORTAL_ADMIN", label: "Portal Admin" },
  { value:"PCB_USER",label:"PCB User"},
  { value: "SUPER_ADMIN", label: "Super Admin" }
];

// =========================
// COMPONENT
// =========================

const LoginModal: React.FC<LoginModalProps> = ({ onLoginSuccess }) => {
  // =========================
  // STATES
  // =========================
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // =========================
  // RESET FORM
  // =========================

  const resetForm = (): void => {
    setSelectedRole("");
    setError("");
  };

  // =========================
  // HANDLE LOGIN
  // =========================

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError("");

    if (!selectedRole) {
      setError("Please select a role");
      return;
    }

    try {
      setLoading(true);

      // =========================
      // REQUEST BODY
      // =========================

      const requestBody: LoginRequest = {
        role: selectedRole,
      };

      console.log("Logging in as role:", requestBody.role);

      // =========================
      // CALL MOCK LOGIN SERVICE
      // =========================

      const data = await loginUser(requestBody);

      console.log("Login Response Data:", data);

      // =========================
      // CHECK TOKEN
      // =========================

      if (!data?.token) {
        alert("Invalid login response");
        return;
      }

      // =========================
      // CREATE USER OBJECT
      // =========================

      const loggedInUser: LoggedInUser = {
        id: data.userResponse.id,
        username: data.userResponse.username,
        role: data.userResponse.role,
        token: data.token,
        isLoggedIn: true,
        pucCenterCode: data.userResponse.pucCenterCode,
      };

      // =========================
      // STORE IN SESSION STORAGE
      // =========================

      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("username", data.userResponse.username);
      sessionStorage.setItem("userType", data.userResponse.role);
      sessionStorage.setItem("loginStatus", "true");
      sessionStorage.setItem("user", JSON.stringify(loggedInUser));

      // ==========================
      // ROLE BASED NAVIGATION
      // ==========================

      const token = sessionStorage.getItem("token");
      const userTypeRole = sessionStorage.getItem("userType");
      
      if (userTypeRole === "PUC_CENTER_USER") {
        sessionStorage.setItem("pucCenterCode", data.userResponse.pucCenterCode);
      }

      console.log("Session storage data set successfully");
      console.log("Token:", token);
      console.log("Role:", userTypeRole);

      if (token && userTypeRole) {
        switch (userTypeRole) {
          case "ADMIN":
            navigate("/admin-dashboard");
            break;
          case "PCB_VERIFIER":
            navigate("/pcb-verifier-dashboard");
            break;
          case "SITE_VERIFIER":
            navigate("/site-verifier-dashboard");
            break;
          case "CASHIER":
            navigate("/cashier-dashboard");
            break;
          case "PUC_CENTER_USER":
            navigate("/pucc-dashboard");
            break;
          case "PORTAL_ADMIN":
            navigate("/portal-admin-dashboard");
            break;
          case "PCB_USER":
            navigate("/pcb-user-dashboard");
            break;
          case "SUPER_ADMIN":
            navigate("/super-admin-dashboard");
            break;
          default:
            navigate("/");
        }
      }

      // =========================
      // CALLBACK
      // =========================

      if (onLoginSuccess) {
        onLoginSuccess(loggedInUser);
      }

      // =========================
      // CLOSE MODAL
      // =========================

      const modalElement = document.getElementById("loginModal");

      if (modalElement) {
        const modal =
          bootstrap.Modal.getInstance(modalElement) ||
          new bootstrap.Modal(modalElement);

        modal.hide();

        // REMOVE BACKDROP
        setTimeout(() => {
          document.body.classList.remove("modal-open");
          document.body.style.overflow = "";
          document.body.style.paddingRight = "";
          document
            .querySelectorAll(".modal-backdrop")
            .forEach((el) => el.remove());
        }, 300);
      }

      // =========================
      // RESET FORM
      // =========================

      resetForm();
    } catch (err) {
      const error = err as Error;
      console.error("Login Error:", error);
      setError(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // Use a portal to render at document.body level so the modal
  // escapes the sticky header's stacking context (z-index: 1030)
  return createPortal(
    <div
      className="modal fade"
      id="loginModal"
      tabIndex={-1}
      aria-labelledby="loginModalLabel"
      aria-hidden="true"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content puc-modal">
          {/* HEADER */}
          <div className="modal-header puc-modal-header">
            <h5 className="modal-title" id="loginModalLabel">
              PUCC Login
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>

          {/* BODY */}
          <div className="modal-body">
            <form onSubmit={handleLogin} className="puc-login-form">
              {/* ROLE SELECTION */}
              <div className="mb-3">
                <label className="puc-label">Select Role</label>
                <select
                  className="form-select puc-input"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  required
                >
                  <option value="">select role</option>
                  {ROLE_OPTIONS.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>

             

              {/* ERROR */}
              {error && (
                <div className="text-danger text-center mb-3">{error}</div>
              )}

              {/* BUTTONS */}
              <div className="d-flex justify-content-center gap-3 mt-4">
                <button
                  type="submit"
                  className="btn puc-login-btn"
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Login"}
                </button>

                <button
                  type="button"
                  className="btn puc-reset-btn"
                  onClick={resetForm}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default LoginModal;