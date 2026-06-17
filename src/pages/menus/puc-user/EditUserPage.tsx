import { useState, useEffect } from "react";
import type { SyntheticEvent } from "react";
import Swal from "sweetalert2";
import { EditUserDetails } from "../../../services/menu/User/EditUserDetailsService";

export interface EditUserForm {
  userName: string;
  name: string;
  address: string;
  pucAuthorisedPerson: string;
  mobileNumber: string;
  officeNumber: string;
  mailId: string;
}

const initialFormState: EditUserForm = {
  userName: "",
  name: "",
  address: "",
  pucAuthorisedPerson: "",
  mobileNumber: "",
  officeNumber: "",
  mailId: ""
};

const DummyValues: EditUserForm = {
  userName: "",
  name: "ABC",
  address: "ASDF GHJK",
  pucAuthorisedPerson: "Person A",
  mobileNumber: "",
  officeNumber: "",
  mailId: ""
};

const EditUserPage = () => {
  const [formData, setFormData] = useState<EditUserForm>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof EditUserForm, string>>>({});

  const formatUpperCase = (value: string) => value.toUpperCase();

  const handleChange = (field: keyof EditUserForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const username = sessionStorage.getItem("username") || "";
    
    
    setFormData((prev) => ({
      ...prev,
      userName: username,
      name: DummyValues.name,
      address: DummyValues.address,
      pucAuthorisedPerson: DummyValues.pucAuthorisedPerson,
    }));
  }, []);

  const handleTextChange = (field: keyof EditUserForm, value: string) => {
    const normalized = ["name", "address", "pucAuthorisedPerson"].includes(field)
      ? formatUpperCase(value)
      : value;

    handleChange(field, normalized);
  };

  const validateForm = () => {
    const currentErrors: Partial<Record<keyof EditUserForm, string>> = {};

    if (!formData.mobileNumber.trim()) {
      currentErrors.mobileNumber = "Mobile number is required.";
    } else if (!/^\d{9,10}$/.test(formData.mobileNumber)) {
      currentErrors.mobileNumber = "Enter a valid 9 to 10 digit mobile number.";
    }
    if (!formData.officeNumber.trim()) {
      currentErrors.officeNumber = "Office number is required.";
    } else if (!/^\d{9,10}$/.test(formData.officeNumber)) {
      currentErrors.officeNumber = "Enter a valid 9 to 10 digit office number.";
    }
    if (!formData.mailId.trim()) {
      currentErrors.mailId = "Email is required.";
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.mailId)) {
      currentErrors.mailId = "Enter a valid email address.";
    }

    setErrors(currentErrors);
    return Object.keys(currentErrors).length === 0;
  };

  const handleUpdate = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    if (!validateForm()) {
      Swal.fire({
        icon: "warning",
        title: "Validation Error",
        text: "Please fix the highlighted fields before updating.",
        confirmButtonColor: "#198754",
      });
      return;
    }

    
    EditUserDetails(formData);

    Swal.fire({
      icon: "success",
      title: "Updated",
      text: "User details have been updated successfully.",
      confirmButtonColor: "#198754",
    });
  };

  const handleCancel = () => {
    setFormData(initialFormState);
    setErrors({});
    window.history.back();
  };

  const renderError = (field: keyof EditUserForm) => {
    return errors[field] ? <small className="text-danger">{errors[field]}</small> : null;
  };

  return (
    <div className="container mt-4" id="card_comp">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="containerSection content-bg content-Space p-4">
            <h4 className="mb-4" id="issuePUCcol">
              <strong>Edit User Details</strong>
            </h4>
            
            {/* The onSubmit handler runs handleUpdate when the button is clicked */}
            <form id="formEditUser" onSubmit={handleUpdate}>
              <div className="row g-3">
                <div className="col-12">
                  <label className="field-label resp-label-section" htmlFor="userName">
                    User Name
                  </label>
                  <input
                    id="userName"
                    className="form-control"
                    value={formData.userName}
                    onChange={(e) => handleTextChange("userName", e.target.value)}
                    autoComplete="off"
                    disabled
                  />
                  {renderError("userName")}
                </div>

                <div className="col-12">
                  <label className="field-label resp-label-section" htmlFor="name">
                    PUC Center Name
                  </label>
                  <input
                    id="name"
                    className="form-control"
                    title="PUC Center Name maximum character 30"
                    value={formData.name}
                    maxLength={30}
                    onChange={(e) => handleTextChange("name", e.target.value)}
                    autoComplete="off"
                    disabled
                  />
                  {renderError("name")}
                </div>

                <div className="col-12">
                  <label className="field-label resp-label-section" htmlFor="address">
                    PUC Center Address
                  </label>
                  <input
                    id="address"
                    className="form-control"
                    title="PUC Center Address maximum character 50"
                    value={formData.address} 
                    maxLength={50}
                    onChange={(e) => handleTextChange("address", e.target.value)}
                    autoComplete="off"
                    disabled
                  />
                  {renderError("address")}
                </div>

                <div className="col-12">
                  <label className="field-label resp-label-section" htmlFor="pucAuthorisedPerson">
                    PUC Authorised Person
                  </label>
                  <input
                    id="pucAuthorisedPerson"
                    className="form-control"
                    title="PUC Authorised Person maximum character 30"
                    value={formData.pucAuthorisedPerson}
                    maxLength={30}
                    onChange={(e) => handleTextChange("pucAuthorisedPerson", e.target.value)}
                    autoComplete="off"
                    disabled
                  />
                  {renderError("pucAuthorisedPerson")}
                </div>

                <div className="col-12 col-md-6">
                  <label className="field-label resp-label-section" htmlFor="mobileNumber">
                    Mobile Number
                  </label>
                  <input
                    id="mobileNumber"
                    className="form-control"
                    value={formData.mobileNumber}
                    maxLength={10}
                    onChange={(e) => handleChange("mobileNumber", e.target.value.replace(/[^0-9]/g, ""))}
                    autoComplete="off"
                  />
                  {renderError("mobileNumber")}
                </div>

                <div className="col-12 col-md-6">
                  <label className="field-label resp-label-section" htmlFor="officeNumber">
                    Office Number
                  </label>
                  <input
                    id="officeNumber"
                    className="form-control"
                    value={formData.officeNumber}
                    maxLength={10}
                    onChange={(e) => handleChange("officeNumber", e.target.value.replace(/[^0-9]/g, ""))}
                    autoComplete="off"
                  />
                  {renderError("officeNumber")}
                </div>

                <div className="col-12 col-md-6">
                  <label className="field-label resp-label-section" htmlFor="mailId">
                    Email ID
                  </label>
                  <input
                    id="mailId"
                    type="email"
                    className="form-control"
                    value={formData.mailId}
                    onChange={(e) => handleChange("mailId", e.target.value)}
                    autoComplete="off"
                  />
                  {renderError("mailId")}
                </div>

                <div className="col-12 d-flex gap-2 justify-content-end mt-3">
                  
                  <button
                    type="submit"
                    className="btn btn-outline-primary"
                  >
                    Update
                  </button>
                  <button type="button" className="btn btn-outline-danger" onClick={handleCancel}>
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUserPage;