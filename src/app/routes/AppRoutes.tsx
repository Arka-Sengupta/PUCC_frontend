import { BrowserRouter, Routes, Route } from "react-router-dom";
import PucCenterListPage from "../../pages/landingPages/PUCC Center/PucCenterListPage";
import PublicLayout from "../../layouts/PublicLayout";
import FeeCollectMenu from "../../pages/menus/Cashier/FeesCollectMenu";
import HomePage from "../../pages/HomePage";
import PucCenterRegisterPage from "../../pages/landingPages/PUCC Center/PucCenterRegisterPage";
import DocumentUploadPage from "../../pages/landingPages/user/DocumentUploadPage";
import AdminDashboard from "../../pages/dashboard/AdminDashboard";
import CashierDashboard from "../../pages/dashboard/CashierDashboard";
import PcbVerifierDashboard from "../../pages/dashboard/PcbVerifierDashboard";
import PuccDashboard from "../../pages/dashboard/PuccDashboard";
import SiteVerifierDashboard from "../../pages/dashboard/SiteVerifierDashboard";
import ApproveUserMenu from "../../pages/menus/Admin/ApproveUserMenu";
import DocumentVerificationMenu from "../../pages/menus/Admin/DocumentVerificationMenu";
import SiteInspectionMenu from "../../pages/menus/site-verifier/SiteInspectionMenu";
import PcbVerificationStatus from "../../pages/menus/pcb-verifier/PcbVerificationStatus";
import IssuePuc from "../../pages/menus/puc-user/PucIssueMenu";
import IssuePucMain from "../../pages/menus/puc-user/PucIssueMainMenu";
import EditUserPage from "../../pages/menus/puc-user/EditUserPage";
import ProtectedRoute from "./ProtectedRoutes";
import ApplicationTrackerMainPage from "../../pages/landingPages/common/ApplicationTrackerMainPage";
import ApplicationTrackerPage from "../../pages/landingPages/common/ApplicationTrackerPage";
import ApplicationSlipPage from "../../pages/landingPages/common/ApplicationSlipPage";
import PUCCertificateHomePage from "../../pages/landingPages/Download/PUCCertificateHomePage";
import OnlinePuccPaymentPage from "../../pages/landingPages/Payment/OnlinePuccPaymentPage";
import DownloadFineRecieptPage from "../../pages/landingPages/Payment/DownloadFineRecieptPage";
import OnlineVehiclePaymentPage from "../../pages/landingPages/Payment/OnlineVehiclePaymentPage";
import AraiEquipmentPage from "../../pages/landingPages/Machine/AraiEquipmentPage";
import ContactPage from "../../pages/landingPages/common/ContactPage";
import NotificationPage from "../../pages/landingPages/Notification/NotificationPage";
import ChangeUserPasswordPage from "../../pages/menus/puc-user/ChangeUserPasswordPage";
import PucCenterCertificatePage from "../../pages/landingPages/PUCC Center/PUCCenterCertificatePage";
import GSTRequestPage from "../../pages/landingPages/common/GSTRequestPage";
import VahanDataCorrectionPage from "../../pages/landingPages/RTO/VahanDataCorrectionPage";
import CenterMobileConfigPage from "../../pages/landingPages/PUCC Center/CenterMobileConfigPage";
import PuccHistoryPage from "../../pages/landingPages/Reports/PuccHistoryPage";
import PuccDetailsCode from "../../pages/landingPages/Reports/PuccDetailsCode";
import ReprintPUCCertificate from "../../pages/landingPages/Reports/ReprintPUCCertificate";
import IssuedPUCCertificate from "../../pages/landingPages/Reports/IssuedPUCCertificate";
import PUCCenterDetailedReportPage from "../../pages/landingPages/Reports/PucCenterDetailReportPage";
import PuccSummaryClassBased from "../../pages/landingPages/Reports/PuccSummaryClassBased";
import FeeCollectionReport from "../../pages/landingPages/Reports/FeeCollectionReport";
import MachineAMCReport from "../../pages/landingPages/Reports/MachineAMCReport";
import EPollutionReport from "../../pages/landingPages/Reports/EPollutionReport";
import ZonalReport from "../../pages/landingPages/Reports/ZonalReport";
import MachineDetailsAdd from "../../pages/landingPages/Machine/MachineDetailsAdd";
import MachineDetailsEditPending from "../../pages/landingPages/Machine/MachineDetailsEditPending";
import MachineDetailsEdit from "../../pages/landingPages/Machine/MachineDetailsEdit";
import WorkPlaceChange from "../../pages/landingPages/PUCC Center/WorkPlaceChange";
import DownloadWorkPlaceChangeApp from "../../pages/landingPages/PUCC Center/DownloadWorkPlaceChangeApp";
import WorkPlaceChangeUploadDoc from "../../pages/landingPages/PUCC Center/WorkPlaceChangeUploadDoc";
import WorkPlaceChangeStatusCheck from "../../pages/landingPages/PUCC Center/WorkPlaceChangeStatusCheck";
import TransferOfOwnership from "../../pages/landingPages/PUCC Center/TransferOfOwnership";
import OwnershipTransferDocUpload from "../../pages/landingPages/PUCC Center/OwnershipTransferDocUpload";
import OwnershipTransferStatusCheck from "../../pages/landingPages/PUCC Center/OwnerShipTransferStatusCheck";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          
          {/*  PUBLIC ROUTES               */}
          <Route path="/" element={<HomePage />} />
          <Route path="/register-puc-center" element={<PucCenterRegisterPage />} />
          <Route path="/upload-docs" element={<DocumentUploadPage />} />
          <Route path="/puc-center-list" element={<PucCenterListPage />} />
          <Route path="/application-tracker" element={<ApplicationTrackerMainPage />} />
          <Route path="/view-application-status" element={<ApplicationTrackerPage />} />
          <Route path="/application-slip" element={<ApplicationSlipPage />} />
          <Route path="/puc-certificate" element={<PUCCertificateHomePage />} />
          <Route path="/online-pucc-payment" element={<OnlinePuccPaymentPage />} />
          <Route path="/online-vehicle-payment" element={<OnlineVehiclePaymentPage />} />
          <Route path="/fine-reciepts" element={<DownloadFineRecieptPage />} />
          <Route path="/arai-equipment" element={<AraiEquipmentPage />} />
          <Route path="/contactus" element={<ContactPage />} />
          <Route path="/notification-forms" element={<NotificationPage />} />

          {/* ADMIN ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/admin-dashboard/approve-users" element={<ApproveUserMenu />} />
            <Route path="/admin-dashboard/verify-document" element={<DocumentVerificationMenu />} />
          </Route>

          {/* CASHIER ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["CASHIER"]} />}>
            <Route path="/cashier-dashboard" element={<CashierDashboard />} />
            <Route path="/cashier-dashboard/fees-collect" element={<FeeCollectMenu />} />
          </Route>

          {/* PCB VERIFIER ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["PCB_VERIFIER"]} />}>
            <Route path="/pcb-verifier-dashboard" element={<PcbVerifierDashboard />} />
            <Route path="/pcb-verifier-dashboard/pcb-verification-status" element={<PcbVerificationStatus />} />
          </Route>

          {/* SITE VERIFIER ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["SITE_VERIFIER"]} />}>
            <Route path="/site-verifier-dashboard" element={<SiteVerifierDashboard />} />
            <Route path="/site-verifier-dashboard/site-inspection" element={<SiteInspectionMenu />} />
          </Route>

          {/* PUC CENTER USER ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["PUC_CENTER_USER"]} />}>
            <Route path="/pucc-dashboard" element={<PuccDashboard />} />
            <Route path="/pucc-dashboard/issue-puc" element={<IssuePuc />} />
            <Route path="/pucc-dashboard/issue-puc-main" element={<IssuePucMain />} />
            <Route path="/pucc-dashboard/edit-user" element={<EditUserPage />} />
            <Route path="/pucc-dashboard/change-password" element={<ChangeUserPasswordPage />} />
            <Route path="/pucc-dashboard/view-certificate" element={<PucCenterCertificatePage />} />
            <Route path="/pucc-dashboard/gst-request" element={<GSTRequestPage />} />
            <Route path="/pucc-dashboard/vahan-data-correction" element={<VahanDataCorrectionPage />} />
            <Route path="/pucc-dashboard/centre-mobile-configuration" element={<CenterMobileConfigPage />} />
            <Route path="/pucc-dashboard/pucc-history" element={<PuccHistoryPage/>} />
            <Route path="/pucc-dashboard/pucc-details-code" element={<PuccDetailsCode/>}/>
            <Route path="/pucc-dashboard/reprint-puc-certificate" element={<ReprintPUCCertificate/>}/>
            <Route path="pucc-dashboard/issued-certificate" element={<IssuedPUCCertificate/>}/>
            <Route path="pucc-dashboard/center-detail-report" element={<PUCCenterDetailedReportPage/>}/>
            <Route path="pucc-dashboard/class-based-summary" element={<PuccSummaryClassBased/>}/>
            <Route path="pucc-dashboard/fee-collection-report" element={<FeeCollectionReport/>}/>
            <Route path="pucc-dashboard/amc-report" element={<MachineAMCReport/>}/>
            <Route path="pucc-dashboard/e-pollution-report" element={<EPollutionReport/>}/>
            <Route path="pucc-dashboard/zonal-report" element={<ZonalReport/>}/>
            <Route path="pucc-dashboard/machine-details-add" element={<MachineDetailsAdd/>}/>
            <Route path="pucc-dashboard/machine-details-edit-pending" element={<MachineDetailsEditPending/>}/>
            <Route path="pucc-dashboard/machine-details-edit" element={<MachineDetailsEdit/>}/>
            <Route path="pucc-dashboard/work-place-change-application" element={<WorkPlaceChange/>}/>
            <Route path="pucc-dashboard/download-work-place-change-application" element={<DownloadWorkPlaceChangeApp/>}/>
            <Route path="pucc-dashboard/work-place-change-document-upload" element={<WorkPlaceChangeUploadDoc/>}/>
            <Route path="pucc-dashboard/work-place-change-status-check" element={<WorkPlaceChangeStatusCheck/>}/>
            <Route path="pucc-dashboard/transfer-of-ownership" element={<TransferOfOwnership/>}/>
            <Route path="pucc-dashboard/transfer-of-ownership-upload" element={<OwnershipTransferDocUpload/>}/>
            <Route path="pucc-dashboard/transfer-of-ownership-status" element={<OwnershipTransferStatusCheck/>}/>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;