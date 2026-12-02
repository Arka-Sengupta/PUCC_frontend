import { useState, type ChangeEvent } from "react";
import { postPucCenterCreate } from "../../../services/landing/RegisterPucService";
import { getStates } from "../../../services/common/LocationService";
import { getStateConfiguration, type StateConfig } from "../../../services/landing/StateConfigService";
import { useEffect } from "react";

interface FormDataType {
  state: string;
  office_name: string;
  center_name: string;
  center_category: string;
  gst_no: string;
  urban: string;
  owcatg: boolean;
  operator_name: string;
  operator_education: string;
  operator_trained: boolean;
  driver_license: boolean;
  computer_hardware: boolean;
  software_os: boolean;
  person_address_other_state: boolean;
  latitude: string;
  longitude: string;
  authorized_person: string;
  additional_details_1: string;
  additional_details_2: string;
  additional_details_3: string;
  mobile_no: string;
  office_no: string;
  email: string;
  addr1: string;
  addr2: string;
  pin_code: string;
  user_name: string;
  password: string;
  confirm_password: string;
}

interface MachineFormType {
  machine_type: string;
  manufacturer: string;
  model: string;
  approvalType: string;
  serialNo: string;
  approvalAgency: string;
  approvalDate: string;
  manufactureYear: string;
  bsNorm: string;
  amcDate: string;
  amcExpiry: string;
  calibrationFrom: string;
  calibrationTo: string;
  lambdaCapacity: boolean;
}

interface PaymentFormType {
  regFromDate: string;
  regToDate: string;
  oldPucCode: string;
  paymentType: string;
}

interface ErrorType {
  [key: string]: string;
}

const PucCenterRegister: React.FC = () => {
  
  const [currentStep, setCurrentStep] = useState<number>(1);
  const totalSteps = 6;
  const stepTitles = [
    "Center Details",
    "Contact Info",
    "Address",
    "Machine Details",
    "Payment",
    "Login Credentials"
  ];

  const [apiResponse, setApiResponse] = useState<any>(null);
  const [selectedState, setSelectedState] = useState<string>("");
  const [machineType, setMachineType] = useState<string>("");
  const [errors, setErrors] = useState<ErrorType>({});
  const [machineErrors, setMachineErrors] = useState<ErrorType>({});
  const [successMsg, setSuccessMsg] = useState<string>("");
  const [existingPUC, setExistingPUC] = useState<boolean>(false);
  const today = new Date().toISOString().split("T")[0];

  const [stateConfig, setStateConfig] = useState<StateConfig | null>(null);

  const [States, setStates] = useState<string[]>([]);
  
  useEffect(() => {
    getStates().then(setStates);
  }, []);

  useEffect(() => {
    if (selectedState) {
      getStateConfiguration(selectedState).then(setStateConfig);
    } else {
      setStateConfig(null);
      setFormData(prev => ({ ...prev, office_name: "" }));
    }
  }, [selectedState]);

  const capitalizeWords = (text: string): string => {
    return text
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const machineData: any = {
    "Opacity Meter": {
      Bosch: {
        models: ["BEA 350", "BEA 250"],
        approvalTypes: {
          CMVR: {
            agency: "ARAI",
            date: "2022-01-15",
          },
        },
      },
    },

    "Multi Gas Analyzer": {
      AVL: {
        models: ["DiGas 444", "DiGas 220"],
        approvalTypes: {
          CPCB: {
            agency: "ICAT",
            date: "2023-03-12",
          },
        },
      },
    },
  };

  const [formData, setFormData] = useState<FormDataType>({
    state: "",
    office_name: "",
    center_name: "",
    center_category: "",
    gst_no: "",
    urban: "",
    owcatg: false,
    operator_name: "",
    operator_education: "",
    operator_trained: false,
    driver_license: false,
    computer_hardware: false,
    software_os: false,
    person_address_other_state: false,
    latitude: "",
    longitude: "",
    authorized_person: "",
    additional_details_1: "",
    additional_details_2: "",
    additional_details_3: "",
    mobile_no: "",
    office_no: "",
    email: "",
    addr1: "",
    addr2: "",
    pin_code: "",
    user_name: "",
    password: "",
    confirm_password: "",
  });

  const [machineForm, setMachineForm] = useState<MachineFormType>({
    machine_type: "",
    manufacturer: "",
    model: "",
    approvalType: "",
    serialNo: "",
    approvalAgency: "",
    approvalDate: "",
    manufactureYear: "",
    bsNorm: "",
    amcDate: "",
    amcExpiry: "",
    calibrationFrom: "",
    calibrationTo: "",
    lambdaCapacity: false,
  });

  const [paymentForm, setPaymentForm] = useState<PaymentFormType>({
    regFromDate: "",
    regToDate: "",
    oldPucCode: "",
    paymentType: "Counter Payment",
  });

  const generateCaptcha = (): string =>
    Math.random().toString(36).substring(2, 8);

  const [captcha, setCaptcha] = useState<string>(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState<string>("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMachineChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = e.target;
    setMachineForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleManufacturerSelect = (manufacturer: string): void => {
    setMachineForm((prev) => ({
      ...prev,
      manufacturer,
      model: "",
      approvalType: "",
      approvalAgency: "",
      approvalDate: "",
    }));
  };

  const handleApprovalTypeSelect = (approvalType: string): void => {
    const approvalData =
      machineData[machineType][machineForm.manufacturer].approvalTypes[
        approvalType
      ];

    setMachineForm((prev) => ({
      ...prev,
      approvalType,
      approvalAgency: approvalData.agency,
      approvalDate: approvalData.date,
    }));
  };

  const handleAMCDate = (date: string): void => {
    const expiry = new Date(date);
    expiry.setFullYear(expiry.getFullYear() + 1);

    setMachineForm((prev) => ({
      ...prev,
      amcDate: date,
      amcExpiry: expiry.toISOString().split("T")[0],
    }));
  };

  const handleCalibrationDate = (date: string): void => {
    const toDate = new Date(date);
    toDate.setMonth(toDate.getMonth() + 4);

    setMachineForm((prev) => ({
      ...prev,
      calibrationFrom: date,
      calibrationTo: toDate.toISOString().split("T")[0],
    }));
  };

  const handleRegFromDate = (date: string): void => {
    const expiry = new Date(date);
    expiry.setFullYear(expiry.getFullYear() + 1);

    setPaymentForm((prev) => ({
      ...prev,
      regFromDate: date,
      regToDate: expiry.toISOString().split("T")[0],
    }));
  };

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case "state":
        if (!value) return "State is required.";
        return "";
      case "office_name":
        if (!value || value === "Select") return "Please select an office.";
        return "";
      case "center_name":
        if (!value.trim()) return "PUC Center name is required.";
        if (value.trim().length < 3)
          return "Center name must be at least 3 characters.";
        if (value.trim().length > 100)
          return "Center name must not exceed 100 characters.";
        return "";
      case "authorized_person":
        if (!value.trim()) return "Authorized person name is required.";
        if (!/^[A-Za-z\s.'-]+$/.test(value.trim()))
          return "Name must contain only letters, spaces, or . ' -";
        if (value.trim().length < 2)
          return "Name must be at least 2 characters.";
        if (value.trim().length > 80)
          return "Name must not exceed 80 characters.";
        return "";
      case "gst_no":
        if (
          value &&
          !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
            value.toUpperCase()
          )
        )
          return "Invalid GST number format (e.g. 22AAAAA0000A1Z5).";
        return "";
      case "latitude":
        if (value) {
          const lat = parseFloat(value);
          if (isNaN(lat)) return "Latitude must be a valid number.";
          if (lat < -90 || lat > 90) return "Latitude must be between -90 and 90.";
          if (!/^-?[0-9]{1,2}(\.[0-9]{1,6})?$/.test(value))
            return "Latitude format invalid (max 6 decimal places).";
        }
        return "";
      case "longitude":
        if (value) {
          const lng = parseFloat(value);
          if (isNaN(lng)) return "Longitude must be a valid number.";
          if (lng < -180 || lng > 180)
            return "Longitude must be between -180 and 180.";
          if (!/^-?[0-9]{1,3}(\.[0-9]{1,6})?$/.test(value))
            return "Longitude format invalid (max 6 decimal places).";
        }
        return "";
      case "mobile_no":
        if (!value) return "Mobile number is required.";
        if (!/^[0-9]{10}$/.test(value))
          return "Mobile number must be exactly 10 digits.";
        if (!/^[6-9][0-9]{9}$/.test(value))
          return "Mobile number must start with 6, 7, 8, or 9.";
        return "";
      case "office_no":
        if (value && !/^[0-9]{1,11}$/.test(value))
          return "Office number must be 1–11 digits.";
        return "";
      case "email":
        if (!value.trim()) return "Email ID is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()))
          return "Enter a valid email address.";
        if (value.length > 254) return "Email address is too long.";
        return "";
      case "addr1":
        if (!value.trim()) return "Address Line 1 is required.";
        if (value.trim().length < 5)
          return "Address Line 1 must be at least 5 characters.";
        if (value.trim().length > 150)
          return "Address Line 1 must not exceed 150 characters.";
        return "";
      case "addr2":
        if (!value.trim()) return "Address Line 2 is required.";
        if (value.trim().length < 5)
          return "Address Line 2 must be at least 5 characters.";
        if (value.trim().length > 150)
          return "Address Line 2 must not exceed 150 characters.";
        return "";
      case "pin_code":
        if (!value) return "Pin code is required.";
        if (!/^[0-9]{6}$/.test(value))
          return "Pin code must be exactly 6 digits.";
        if (!/^[1-9][0-9]{5}$/.test(value))
          return "Pin code cannot start with 0.";
        return "";
      case "user_name":
        if (!value) return "Username is required.";
        if (value.length < 4) return "Username must be at least 4 characters.";
        if (value.length > 30) return "Username must not exceed 30 characters.";
        if (/^[_]/.test(value))
          return "Username cannot start with an underscore.";
        if (!/^[A-Za-z0-9_]+$/.test(value))
          return "Username may only contain letters, numbers, and underscores.";
        return "";
      case "password":
        if (!value) return "Password is required.";
        if (value.length < 8) return "Password must be at least 8 characters.";
        if (value.length > 64) return "Password must not exceed 64 characters.";
        if (!/[A-Z]/.test(value))
          return "Password must contain at least one uppercase letter.";
        if (!/[a-z]/.test(value))
          return "Password must contain at least one lowercase letter.";
        if (!/[0-9]/.test(value))
          return "Password must contain at least one digit.";
        if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value))
          return "Password must contain at least one special character.";
        return "";
      case "confirm_password":
        if (!value) return "Please confirm your password.";
        if (value !== formData.password) return "Passwords do not match.";
        return "";
      default:
        return "";
    }
  };

  /** Validates only the fields relevant to the given step */
  const validateStep = (step: number): boolean => {
    let isValid = true;
    const newErrors: ErrorType = {};

    const check = (name: keyof FormDataType) => {
      const err = validateField(name, formData[name]);
      if (err) {
        newErrors[name] = err;
        isValid = false;
      } else {
        newErrors[name] = ""; 
      }
    };

    if (step === 1) {
      check("state");
      check("office_name");
      check("center_name");
      check("authorized_person");
      check("gst_no");
    } else if (step === 2) {
      check("mobile_no");
      check("office_no");
      check("email");
    } else if (step === 3) {
      check("addr1");
      check("addr2");
      check("pin_code");
      check("latitude");
      check("longitude");
    } else if (step === 4) {
      
      const newMachineErrors: ErrorType = {};
      if (!machineForm.machine_type) {
        newMachineErrors.machine_type = "Please select a machine type.";
        isValid = false;
      }
      if (machineForm.machine_type && (!machineForm.manufacturer || machineForm.manufacturer === "Select")) {
        newMachineErrors.manufacturer = "Please select a manufacturer.";
        isValid = false;
      }
      if (machineForm.manufacturer && machineForm.manufacturer !== "Select" && (!machineForm.model || machineForm.model === "Select")) {
        newMachineErrors.model = "Please select a machine model.";
        isValid = false;
      }
      if (machineForm.machine_type && (!machineForm.approvalType || machineForm.approvalType === "Select")) {
        newMachineErrors.approvalType = "Please select an approval type.";
        isValid = false;
      }
      if (!machineForm.serialNo.trim()) {
        newMachineErrors.serialNo = "Machine serial number is required.";
        isValid = false;
      } else if (!/^[A-Za-z0-9\-\/]{3,30}$/.test(machineForm.serialNo.trim())) {
        newMachineErrors.serialNo = "Serial number must be 3–30 alphanumeric characters (- and / allowed).";
        isValid = false;
      }
      if (machineForm.manufactureYear) {
        if (new Date(machineForm.manufactureYear) > new Date()) {
          newMachineErrors.manufactureYear = "Manufacture date cannot be in the future.";
          isValid = false;
        }
      }
      if (machineForm.amcDate) {
        if (new Date(machineForm.amcDate) > new Date()) {
          newMachineErrors.amcDate = "AMC date cannot be in the future.";
          isValid = false;
        }
      }
      if (machineForm.calibrationFrom) {
        if (new Date(machineForm.calibrationFrom) > new Date()) {
          newMachineErrors.calibrationFrom = "Calibration start date cannot be in the future.";
          isValid = false;
        }
      }
      setMachineErrors(newMachineErrors);
    } else if (step === 5) {
      
      isValid = true;
    } else if (step === 6) {
      check("user_name");
      check("password");
      check("confirm_password");
    }

    if (step !== 4) {
      setErrors((prev) => ({ ...prev, ...newErrors }));
    }

    return isValid;
  };

  /** Real-time blur handler for main form fields */
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = e.target;
    const errMsg = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: errMsg,
    }));
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => prev - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (
    e: React.MouseEvent<HTMLButtonElement>
  ): Promise<void> => {
    e.preventDefault();

    const isStep6Valid = validateStep(6);
    
    let isCaptchaValid = true;
    const currentErrors = { ...errors };

    if (!captchaInput) {
      currentErrors.captcha_missing = "Captcha required";
      isCaptchaValid = false;
    } else if (captchaInput !== captcha) {
      currentErrors.captcha_incorrect = "Captcha incorrect";
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
      isCaptchaValid = false;
    } else {
      currentErrors.captcha_missing = "";
      currentErrors.captcha_incorrect = "";
    }

    setErrors(currentErrors);

    if (!isStep6Valid || !isCaptchaValid) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const payload = {
      sateCode: formData.state,
      rtoCode: formData.office_name,
      centerName: formData.center_name,
      authorisedPersonName: formData.authorized_person,
      mobileNo: formData.mobile_no,
      emailId: formData.email,
      machineType: machineForm.machine_type,
      registrationAmount: 5000,
      address1: formData.addr1,
      address2: formData.addr2,
      pincode: formData.pin_code,
      username: formData.user_name,
      password: formData.password,
    };

    try {
      const res = await postPucCenterCreate(payload);
      if (res) {
        setApiResponse(res);
        const registeredCenter = formData.center_name;
        handleReset();
        setSuccessMsg(`Registration successful for ${registeredCenter}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (error: any) {
      console.error("Frontend error during API call: ", error);
    }
  };

  const handleReset = (): void => {
    setFormData({
      state: "",
      office_name: "",
      center_name: "",
      center_category: "",
      gst_no: "",
      urban: "",
      owcatg: false,
      operator_name: "",
      operator_education: "",
      operator_trained: false,
      driver_license: false,
      computer_hardware: false,
      software_os: false,
      person_address_other_state: false,
      latitude: "",
      longitude: "",
      authorized_person: "",
      additional_details_1: "",
      additional_details_2: "",
      additional_details_3: "",
      mobile_no: "",
      office_no: "",
      email: "",
      addr1: "",
      addr2: "",
      pin_code: "",
      user_name: "",
      password: "",
      confirm_password: "",
    });

    setMachineForm({
      machine_type: "", manufacturer: "", model: "", approvalType: "",
      serialNo: "", approvalAgency: "", approvalDate: "",
      manufactureYear: "", bsNorm: "", amcDate: "",
      amcExpiry: "", calibrationFrom: "", calibrationTo: "",
      lambdaCapacity: false,
    });

    setPaymentForm({
      regFromDate: "", regToDate: "", oldPucCode: "", paymentType: "Counter Payment",
    });

    setSelectedState("");
    setMachineType("");
    setExistingPUC(false);
    setCaptchaInput("");
    setCaptcha(generateCaptcha());
    setErrors({});
    setMachineErrors({});
    setSuccessMsg("");
    setCurrentStep(1); 
  };

  const refreshString = (): void => {
    setCaptchaInput("");
    setCaptcha(generateCaptcha());
  };

  return (
    <div className="container mt-4 custom-form-container">
      <div className="text-center mb-4">
        <h3 className="form-header">
          <b>Register PUC Center</b>
        </h3>
        <p className="text-muted">
          <i>
            Fill out the form Carefully. Fields marked with{" "}
            <span className="text-danger">*</span> are required.
          </i>
        </p>
      </div>

      {/* STEP INDICATOR HEADER
      <div className="d-flex justify-content-between mb-4 overflow-auto">
        {stepTitles.map((title, index) => {
          const stepNum = index + 1;
          const isActive = currentStep === stepNum;
          const isCompleted = currentStep > stepNum;
          
          return (
            <div
              key={stepNum}
              className={`text-center px-2 py-2 flex-grow-1 border-bottom ${
                isActive ? "border-primary border-3 text-primary" : 
                isCompleted ? "border-success border-3 text-success" : 
                "text-muted"
              }`}
              style={{ minWidth: "120px", fontWeight: isActive || isCompleted ? "bold" : "normal" }}
            >
              <div className="mb-1">Step {stepNum}</div>
              <small>{title}</small>
            </div>
          );
        })}
      </div> */}

      <div className="position-relative mb-5 mt-5 d-none d-md-block" style={{ padding: "0 20px" }}>
        
        <div
          style={{
            position: "absolute",
            top: "18px", /* Center of 40px circle minus half of 4px height */
            left: "8%",
            right: "8%",
            height: "4px",
            backgroundColor: "#e9ecef",
            zIndex: 1,
            borderRadius: "2px"
          }}
        ></div>

        <div
          style={{
            position: "absolute",
            top: "18px",
            left: "8%",
            /* Calculate the width percentage dynamically based on current step */
            width: `${((currentStep - 1) / (totalSteps - 1)) * 84}%`,
            height: "4px",
            backgroundColor: "#198754", /* Bootstrap Success Green */
            zIndex: 1,
            transition: "width 0.4s ease",
            borderRadius: "2px"
          }}
        ></div>

        <div className="d-flex justify-content-between position-relative" style={{ zIndex: 2 }}>
          {stepTitles.map((title, index) => {
            const stepNum = index + 1;

            let ui = { 
                bg: "bg-white text-secondary", 
                border: "border-secondary", 
                text: "text-secondary", 
                icon: <i className="fa fa-circle-o" style={{ fontSize: "14px" }}></i>, 
                status: "PENDING",
                shadow: "none"
            };
            
            if (stepNum < currentStep) {
                
                ui = { 
                    bg: "bg-success text-white", 
                    border: "border-success", 
                    text: "text-success", 
                    icon: <i className="fa fa-check"></i>, 
                    status: "COMPLETED",
                    shadow: "0 0 10px rgba(25, 135, 84, 0.3)"
                };
            } else if (stepNum === currentStep) {
                
                ui = { 
                    bg: "bg-primary text-white", 
                    border: "border-primary", 
                    text: "text-primary", 
                    icon: <span>{stepNum}</span>, 
                    status: "IN PROGRESS",
                    shadow: "0 0 0 5px rgba(13, 110, 253, 0.25)" 
                }; 
            }

            return (
              <div key={index} className="d-flex flex-column align-items-center" style={{ width: "16.66%" }}>
                
                <div
                  className={`rounded-circle d-flex align-items-center justify-content-center border border-2 ${ui.border} ${ui.bg}`}
                  style={{ 
                    width: "40px", 
                    height: "40px", 
                    fontSize: "1.1rem", 
                    fontWeight: "bold",
                    zIndex: 2,
                    boxShadow: ui.shadow,
                    transition: "all 0.3s ease" 
                  }}
                >
                  {ui.icon}
                </div>

                <div 
                  className={`mt-2 text-wrap text-center ${stepNum === currentStep ? "text-dark" : "text-muted"}`} 
                  style={{ fontSize: "0.85rem", fontWeight: stepNum === currentStep ? "700" : "500" }}
                >
                  {title}
                </div>
                
                {/* status text */}
                <div className={`mt-1 fw-bold ${ui.text}`} style={{ fontSize: "0.7rem", letterSpacing: "0.5px" }}>
                  {ui.status}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {successMsg && (
        <div className="alert alert-success text-center mt-3">
          <strong>
            <br />
            {JSON.stringify(apiResponse, null, 2)}
            <br />
            {successMsg}
          </strong>
        </div>
      )}

      <form>
        
        {/* step   1:   center   details */}
        
        {currentStep === 1 && (
          <div className="form-section mb-4">
            <div className="section-title mb-3">
              <h5 className="mb-0 border-bottom pb-2"><b>Center Details</b></h5>
            </div>
            <div className="section-body">
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>Select State <span className="text-danger ms-1">*</span></label>
                  <select
                    className={`form-select ${errors.state ? "is-invalid" : ""}`}
                    value={selectedState}
                    onChange={(e) => {
                      setSelectedState(e.target.value);
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    name="state"
                  >
                    <option value="">Select</option>
                    {States.map((state) => (
                      <option key={state} value={state.toUpperCase()}>
                        {state}
                      </option>
                    ))}
                  </select>
                  {errors.state && <div className="invalid-feedback text">{errors.state}</div>}
                </div>

                <div className="col-md-4 mb-3">
                  <label>Select Office <span className="text-danger ms-1">*</span></label>
                  <select
                    className={`form-select ${errors.office_name ? "is-invalid" : ""}`}
                    name="office_name"
                    value={formData.office_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value="">Select</option>
                    {stateConfig?.offices?.map((office) => (
                      <option key={office} value={office}>{office}</option>
                    ))}
                  </select>
                  {errors.office_name && <div className="invalid-feedback text">{errors.office_name}</div>}
                </div>

                <div className="col-md-4 mb-3">
                  <label>PUC Center Name <span className="text-danger ms-1">*</span></label>
                  <input
                    className={`form-control ${errors.center_name ? "is-invalid" : ""}`}
                    name="center_name"
                    value={formData.center_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.center_name && <div className="invalid-feedback text">{errors.center_name}</div>}
                </div>
              </div>

              <div className="row mt-3">
                <div className="col-md-6 mb-3">
                  <label>PUC Application ID</label>
                  <input className="form-control" disabled />
                  <p className="text-muted mt-1" style={{fontSize: '0.85em'}}>
                    <i className="text-danger">This Application ID will be generated from above series</i>
                  </p>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Authorized Person Name <span className="text-danger ms-1">*</span></label>
                  <input
                    className={`form-control ${errors.authorized_person ? "is-invalid" : ""}`}
                    name="authorized_person"
                    value={formData.authorized_person}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.authorized_person && <div className="invalid-feedback text">{errors.authorized_person}</div>}
                </div>
              </div>

              {(stateConfig?.center_categoryRandered && stateConfig?.center_working_placeRandered) && (
                <div className="row mt-3">
                  <div className="col-md-6 mb-3">
                    <label>Center Category <span className="text-danger ms-1">*</span></label>
                    <select className="form-select" name="center_category" value={formData.center_category} onChange={handleChange} required>
                      <option value="">Select Category</option>
                      <option value="Cat1">Category 1</option>
                      <option value="Cat2">Category 2</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="row mt-3">
                {stateConfig?.gstApplicable && (
                  <div className="col-md-6 mb-3">
                    <label>GST No. {stateConfig.gstMandatory && <span className="text-danger ms-1">*</span>}</label>
                    <input
                      type="text"
                      className={`form-control ${errors.gst_no ? "is-invalid" : ""}`}
                      name="gst_no"
                      value={formData.gst_no}
                      placeholder="Enter GST No."
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required={stateConfig.gstMandatory}
                    />
                    {errors.gst_no && <div className="invalid-feedback text">{errors.gst_no}</div>}
                  </div>
                )}
                {stateConfig?.centre_security_fees && (
                  <div className="col-md-6 mb-3">
                    <label className="d-block">Centre Locality</label>
                    <div className="form-check form-check-inline mt-2">
                      <input className="form-check-input" type="radio" name="urban" value="urban" checked={formData.urban === "urban"} onChange={handleChange} />
                      <label className="form-check-label">Urban</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name="urban" value="rural" checked={formData.urban === "rural"} onChange={handleChange} />
                      <label className="form-check-label">Rural</label>
                    </div>
                  </div>
                )}
              </div>

              {stateConfig?.owcatg && (
                <div className="row mt-3">
                  <div className="col-md-12 mb-3">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" name="owcatg" checked={formData.owcatg} onChange={(e) => setFormData({...formData, owcatg: e.target.checked})} />
                      <label className="form-check-label">Other Caste</label>
                    </div>
                  </div>
                </div>
              )}

              {(stateConfig?.regn_page_father_nameRandered || stateConfig?.center_applicant_educationRandered || stateConfig?.center_applicant_experienceRandered) && (
                <div className="row mt-3 border-top pt-3">
                  <h6 className="mb-3">Operator / Applicant Details</h6>
                  {stateConfig?.regn_page_father_nameRandered && (
                    <div className="col-md-4 mb-3">
                      <label>Father/Operator Name</label>
                      <input type="text" className="form-control" name="operator_name" value={formData.operator_name} onChange={handleChange} />
                    </div>
                  )}
                  {stateConfig?.center_applicant_educationRandered && (
                    <div className="col-md-4 mb-3">
                      <label>Applicant Education</label>
                      <select className="form-select" name="operator_education" value={formData.operator_education} onChange={handleChange}>
                        <option value="">Select Education</option>
                        <option value="10th">10th Pass</option>
                        <option value="12th">12th Pass</option>
                        <option value="Graduate">Graduate</option>
                      </select>
                    </div>
                  )}
                  {stateConfig?.center_applicant_experienceRandered && (
                    <div className="col-md-4 mb-3 d-flex align-items-end">
                      <div className="form-check mb-2">
                        <input className="form-check-input" type="checkbox" name="operator_trained" checked={formData.operator_trained} onChange={(e) => setFormData({...formData, operator_trained: e.target.checked})} />
                        <label className="form-check-label">Applicant Experienced/Trained</label>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {(stateConfig?.driver_license || stateConfig?.computer_hardware || stateConfig?.software_os) && (
                <div className="row mt-2">
                  {stateConfig?.driver_license && (
                    <div className="col-md-4 mb-2">
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" name="driver_license" checked={formData.driver_license} onChange={(e) => setFormData({...formData, driver_license: e.target.checked})} />
                        <label className="form-check-label">Driver License Available</label>
                      </div>
                    </div>
                  )}
                  {stateConfig?.computer_hardware && (
                    <div className="col-md-4 mb-2">
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" name="computer_hardware" checked={formData.computer_hardware} onChange={(e) => setFormData({...formData, computer_hardware: e.target.checked})} />
                        <label className="form-check-label">Computer Hardware Available</label>
                      </div>
                    </div>
                  )}
                  {stateConfig?.software_os && (
                    <div className="col-md-4 mb-2">
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" name="software_os" checked={formData.software_os} onChange={(e) => setFormData({...formData, software_os: e.target.checked})} />
                        <label className="form-check-label">Software/OS Installed</label>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="form-section mb-4">
            <div className="section-title mb-3">
              <h5 className="mb-0 border-bottom pb-2"><b>Authorized Person Contact Details</b></h5>
            </div>
            <div className="section-body">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Mobile Number <span className="text-danger ms-1">*</span></label>
                  <input
                    className={`form-control ${errors.mobile_no ? "is-invalid" : ""}`}
                    name="mobile_no"
                    value={formData.mobile_no}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={10}
                    placeholder="Enter mobile number"
                  />
                  {errors.mobile_no && <div className="invalid-feedback text">{errors.mobile_no}</div>}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Office Number</label>
                  <input
                    className={`form-control ${errors.office_no ? "is-invalid" : ""}`}
                    name="office_no"
                    value={formData.office_no}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Landline"
                  />
                  {errors.office_no && <div className="invalid-feedback text">{errors.office_no}</div>}
                </div>
              </div>

              <div className="row mt-3">
                <div className="col-md-8 mb-3">
                  <label>Email Id <span className="text-danger ms-1">*</span></label>
                  <input
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="user@example.com"
                  />
                  {errors.email && <div className="invalid-feedback text">{errors.email}</div>}
                </div>
              </div>


            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="form-section mb-4">
            <div className="section-title mb-3">
              <h5 className="mb-0 border-bottom pb-2"><b>PUC Center Address</b></h5>
            </div>
            <div className="section-body">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Address Line 1 <span className="text-danger ms-1">*</span></label>
                  <input
                    type="text"
                    className={`form-control ${errors.addr1 ? "is-invalid" : ""}`}
                    name="addr1"
                    value={formData.addr1}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="House / Flat / Building name"
                  />
                  {errors.addr1 && <div className="invalid-feedback text">{errors.addr1}</div>}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Address Line 2 <span className="text-danger ms-1">*</span></label>
                  <input
                    type="text"
                    className={`form-control ${errors.addr2 ? "is-invalid" : ""}`}
                    name="addr2"
                    value={formData.addr2}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Street / Area / Locality"
                  />
                  {errors.addr2 && <div className="invalid-feedback text">{errors.addr2}</div>}
                </div>
              </div>

              <div className="row mt-3">
                <div className="col-md-6 mb-3">
                  <label>Pin Code <span className="text-danger ms-1">*</span></label>
                  <input
                    type="text"
                    className={`form-control ${errors.pin_code ? "is-invalid" : ""}`}
                    name="pin_code"
                    value={formData.pin_code}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={6}
                    placeholder="Enter PIN code"
                  />
                  {errors.pin_code && <div className="invalid-feedback text">{errors.pin_code}</div>}
                </div>
              </div>

              <div className="row mt-3">
                <div className="col-md-6 mb-3">
                  <label>Latitude</label>
                  <input
                    type="text"
                    className={`form-control ${errors.latitude ? "is-invalid" : ""}`}
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.latitude && <div className="invalid-feedback text">{errors.latitude}</div>}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Longitude</label>
                  <input
                    type="text"
                    className={`form-control ${errors.longitude ? "is-invalid" : ""}`}
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.longitude && <div className="invalid-feedback text">{errors.longitude}</div>}
                </div>
              </div>

              {stateConfig?.person_address_other_state && (
                <div className="row mt-3 border-top pt-3">
                  <div className="col-md-12 mb-3">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" name="person_address_other_state" checked={formData.person_address_other_state} onChange={(e) => setFormData({...formData, person_address_other_state: e.target.checked})} />
                      <label className="form-check-label">Applicant Address in Other State</label>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================= */}
        {currentStep === 4 && (
          <div className="form-section mb-4">
            <div className="section-title mb-3">
              <h5 className="mb-0 border-bottom pb-2"><b>Machine Details</b></h5>
            </div>
            <div className="section-body">
              <div className="row mb-3">
                <div className="col-md-6 mb-3">
                  <label>Machine Type <span className="text-danger ms-1">*</span></label>
                  <select
                    className={`form-select ${machineErrors.machine_type ? "is-invalid" : ""}`}
                    value={machineType}
                    name="machine_type"
                    onChange={(e) => {
                      const selectedType = e.target.value;
                      setMachineType(selectedType);
                      setMachineForm((prev) => ({
                        ...prev,
                        machine_type: selectedType, manufacturer: "", model: "",
                        approvalType: "", serialNo: "", approvalAgency: "",
                        approvalDate: "", manufactureYear: "", bsNorm: "",
                        amcDate: "", amcExpiry: "", calibrationFrom: "", calibrationTo: "", lambdaCapacity: false,
                      }));
                      setMachineErrors({});
                    }}
                  >
                    <option value="">Select Machine</option>
                    <option>Opacity Meter</option>
                    <option>Multi Gas Analyzer</option>
                  </select>
                  {machineErrors.machine_type && <div className="invalid-feedback text">{machineErrors.machine_type}</div>}
                </div>
              </div>

              {machineType && (
                <>
                  <div className="row mt-3">
                    <div className="col-md-6 mb-3">
                      <label>Manufacturer <span className="text-danger ms-1">*</span></label>
                      <select
                        className={`form-select ${machineErrors.manufacturer ? "is-invalid" : ""}`}
                        name="manufacturer"
                        value={machineForm.manufacturer || ""}
                        onChange={(e) => handleManufacturerSelect(e.target.value)}
                      >
                        <option value="">Select</option>
                        {Object.keys(machineData[machineType]).map((m) => (
                          <option key={m}>{m}</option>
                        ))}
                      </select>
                      {machineErrors.manufacturer && <div className="invalid-feedback text">{machineErrors.manufacturer}</div>}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Machine Model <span className="text-danger ms-1">*</span></label>
                      <select
                        className={`form-select ${machineErrors.model ? "is-invalid" : ""}`}
                        name="model"
                        value={machineForm.model || ""}
                        onChange={handleMachineChange}
                      >
                        <option value="">Select</option>
                        {machineForm.manufacturer &&
                          machineData[machineType][machineForm.manufacturer].models.map((model: string) => (
                            <option key={model} value={model}>{model}</option>
                          ))}
                      </select>
                      {machineErrors.model && <div className="invalid-feedback text">{machineErrors.model}</div>}
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col-md-6 mb-3">
                      <label>Approval Type <span className="text-danger ms-1">*</span></label>
                      <select
                        className={`form-select ${machineErrors.approvalType ? "is-invalid" : ""}`}
                        name="approvalType"
                        value={machineForm.approvalType || ""}
                        onChange={(e) => handleApprovalTypeSelect(e.target.value)}
                      >
                        <option value="">Select</option>
                        {machineForm.manufacturer &&
                          Object.keys(machineData[machineType][machineForm.manufacturer].approvalTypes).map((type) => (
                            <option key={type}>{type}</option>
                          ))}
                      </select>
                      {machineErrors.approvalType && <div className="invalid-feedback text">{machineErrors.approvalType}</div>}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Machine Serial No <span className="text-danger ms-1">*</span></label>
                      <input
                        className={`form-control ${machineErrors.serialNo ? "is-invalid" : ""}`}
                        name="serialNo"
                        value={machineForm.serialNo || ""}
                        onChange={handleMachineChange}
                      />
                      {machineErrors.serialNo && <div className="invalid-feedback text">{machineErrors.serialNo}</div>}
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col-md-6 mb-3">
                      <label>Approval Agency</label>
                      <input className="form-control" name="approvalAgency" value={machineForm.approvalAgency || ""} disabled />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Approval Date</label>
                      <input className="form-control" name="approvalDate" value={machineForm.approvalDate || ""} disabled />
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col-md-6 mb-3">
                      <label>Manufacture Year</label>
                      <input
                        type="date"
                        className={`form-control ${machineErrors.manufactureYear ? "is-invalid" : ""}`}
                        name="manufactureYear"
                        onChange={handleMachineChange}
                        max={today}
                      />
                      {machineErrors.manufactureYear && <div className="invalid-feedback text">{machineErrors.manufactureYear}</div>}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>BS Norm</label>
                      <select className="form-select" name="bsNorm" onChange={handleMachineChange}>
                        <option value="">Select</option>
                        <option>BS4</option>
                        <option>BS6</option>
                      </select>
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col-md-6 mb-3">
                      <label>AMC Date</label>
                      <input
                        type="date"
                        className={`form-control ${machineErrors.amcDate ? "is-invalid" : ""}`}
                        name="amcDate"
                        onChange={(e) => handleAMCDate(e.target.value)}
                        max={today}
                      />
                      {machineErrors.amcDate && <div className="invalid-feedback text">{machineErrors.amcDate}</div>}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>AMC Expiry</label>
                      <input type="date" className="form-control" name="amcExpiry" value={machineForm.amcExpiry || ""} disabled />
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col-md-6 mb-3">
                      <label>Calibration From</label>
                      <input
                        type="date"
                        name="calibrationFrom"
                        className={`form-control ${machineErrors.calibrationFrom ? "is-invalid" : ""}`}
                        onChange={(e) => handleCalibrationDate(e.target.value)}
                        max={today}
                      />
                      {machineErrors.calibrationFrom && <div className="invalid-feedback text">{machineErrors.calibrationFrom}</div>}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Calibration To</label>
                      <input type="date" className="form-control" name="calibrationTo" value={machineForm.calibrationTo || ""} disabled />
                    </div>
                  </div>

                  {machineType === "Multi Gas Analyzer" && (
                    <div className="row mt-3">
                      <div className="col-md-6 mb-3">
                        <label>
                          <input
                            type="checkbox"
                            name="lambdaCapacity"
                            checked={machineForm.lambdaCapacity || false}
                            onChange={(e) => setMachineForm((prev) => ({ ...prev, lambdaCapacity: e.target.checked }))}
                          />
                          <span className="ms-2">Lambda Test Capacity</span>
                        </label>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="form-section mb-4">
            <div className="section-title mb-3">
              <h5 className="mb-0 border-bottom pb-2"><b>Payment Details</b></h5>
            </div>
            <div className="section-body">
              <div className="row mb-3">
                <div className="col-md-6">
                  <label>
                    <input
                      type="checkbox"
                      name="existing_puc_centre"
                      checked={existingPUC}
                      onChange={(e) => setExistingPUC(e.target.checked)}
                    />
                    <span className="ms-2 text-danger">Existing PUC Centre</span>
                  </label>
                  <p className="text-muted">(If centre already registered manually)</p>
                </div>
              </div>

              {existingPUC ? (
                <div className="row mt-3">
                  <div className="col-md-4 mb-3">
                    <label>Registration From Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="reg_from_date"
                      value={paymentForm.regFromDate}
                      onChange={(e) => handleRegFromDate(e.target.value)}
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label>Registration To Date</label>
                    <input type="date" name="reg_to_date" className="form-control" value={paymentForm.regToDate} disabled />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label>Old PUC Centre Code</label>
                    <input
                      type="text"
                      name="old_puc_code"
                      className="form-control"
                      value={paymentForm.oldPucCode}
                      onChange={(e) => setPaymentForm((prev) => ({ ...prev, oldPucCode: e.target.value }))}
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-3">
                  <div className="row mb-2"><div className="col-md-4">Application Amount</div><div className="col-md-2">500</div></div>
                  <div className="row mb-2"><div className="col-md-4">Service Fee</div><div className="col-md-2">20</div></div>
                  <div className="row mb-2"><div className="col-md-4">Transaction Fee</div><div className="col-md-2">20</div></div>
                  <div className="row fw-bold border-top pt-2"><div className="col-md-4">Total Amount</div><div className="col-md-2">540</div></div>
                  
                  <div className="row mt-4">
                    <div className="col-md-6">
                      <label>Payment Type</label>
                      <select
                        className="form-select"
                        name="payment_type"
                        value={paymentForm.paymentType}
                        onChange={(e) => setPaymentForm((prev) => ({ ...prev, paymentType: e.target.value }))}
                      >
                        <option>Counter Payment</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {currentStep === 6 && (
          <div className="form-section mb-4">
            <div className="section-title mb-3">
              <h5 className="mb-0 border-bottom pb-2"><b>Login Credentials</b></h5>
            </div>
            <div className="section-body">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Username <span className="text-danger ms-1">*</span></label>
                  <input
                    type="text"
                    className={`form-control ${errors.user_name ? "is-invalid" : ""}`}
                    name="user_name"
                    value={formData.user_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <p className="text-muted mt-1" style={{fontSize: "0.85em"}}>
                    <i className="text-danger">
                      <b>Note:</b> User name must be unique and contain only letters, numbers and underscore. No spaces or other special characters allowed.
                    </i>
                  </p>
                  {errors.user_name && <div className="invalid-feedback text">{errors.user_name}</div>}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Password <span className="text-danger ms-1">*</span></label>
                  <input
                    type="password"
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.password && <div className="invalid-feedback text">{errors.password}</div>}
                </div>
              </div>

              <div className="row mt-3">
                <div className="col-md-6 mb-3">
                  <label>Confirm Password <span className="text-danger ms-1">*</span></label>
                  <input
                    type="password"
                    className={`form-control ${errors.confirm_password ? "is-invalid" : ""}`}
                    name="confirm_password"
                    value={formData.confirm_password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Re-enter password"
                  />
                  {errors.confirm_password && <div className="invalid-feedback text">{errors.confirm_password}</div>}
                </div>
              </div>

              <div className="d-flex align-items-center mb-2 mt-4">
                <h3
                  style={{
                    color: "#fff", textDecoration: "line-through", userSelect: "none",
                    backgroundColor: "black", borderRadius: "5px", width: "100px",
                    height: "30px", fontSize: "22px", textAlign: "center"
                  }}
                >
                  {captcha}
                </h3>
                <button type="button" className="btn btn-sm btn-secondary ms-3" onClick={refreshString}>
                  <i className="fa fa-refresh"></i> Refresh
                </button>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Enter Captcha <span className="text-danger ms-1">*</span></label>
                  <input
                    type="text"
                    placeholder="Enter Captcha"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    className={`form-control me-2 ${errors.captcha_missing || errors.captcha_incorrect ? "is-invalid" : ""}`}
                  />
                  {errors.captcha_missing && <div className="invalid-feedback text">{errors.captcha_missing}</div>}
                  {errors.captcha_incorrect && <div className="invalid-feedback text">{errors.captcha_incorrect}</div>}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center mb-5 mt-4 pt-3 border-top">
          {currentStep > 1 && (
            <button className="btn btn-secondary me-3" type="button" onClick={handlePrev}>
              &laquo; Previous
            </button>
          )}

          {currentStep < totalSteps ? (
            <button className="btn btn-primary me-3" type="button" onClick={handleNext}>
              Next &raquo;
            </button>
          ) : (
            <button className="btn btn-success me-3" type="button" onClick={handleSubmit}>
              Register
            </button>
          )}

          <button className="btn btn-danger" type="button" onClick={handleReset}>
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default PucCenterRegister;