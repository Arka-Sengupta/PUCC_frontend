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
import PuccHistoryPage from "../../pages/landingPages/Reports/PUCuser/PuccHistoryPagePUCuser";
import PuccDetailsCode from "../../pages/landingPages/Reports/PUCuser/PuccDetailsCodePUCuser";
import ReprintPUCCertificate from "../../pages/landingPages/Reports/PUCuser/ReprintPUCCertificatePUCuser";
import IssuedPUCCertificate from "../../pages/landingPages/Reports/PUCuser/IssuedPUCCertificatePUCuser";
import PUCCenterDetailedReportPage from "../../pages/landingPages/Reports/PUCuser/PucCenterDetailReportPagePUCuser";
import PuccSummaryClassBased from "../../pages/landingPages/Reports/PuccSummaryClassBased";
import FeeCollectionReport from "../../pages/landingPages/Reports/PUCuser/FeeCollectionReportPUCuser";
import MachineAMCReport from "../../pages/landingPages/Reports/PUCuser/MachineAMCReportPUCuser";
import EPollutionReport from "../../pages/landingPages/Reports/PUCuser/EPollutionReportPUCuser";
import ZonalReport from "../../pages/landingPages/Reports/PUCuser/ZonalReportPUCuser";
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
import PucCenterMerge from "../../pages/landingPages/PUCC Center/PucCenterMerge";
import MachineAMCUpdateRequest from "../../pages/landingPages/Machine/MachineAMCUpdateRequest";
import CancelPUCCUser from "../../pages/landingPages/RTO/CancelPUCCCenter";
import ApproveRenewalRequest from "../../pages/landingPages/RTO/ApproveRenewalRequest";
import BlockPUCUser from "../../pages/landingPages/RTO/BlockPUCUser";
import GSTApproval from "../../pages/landingPages/RTO/GSTApproval";
import GSTDtlsEntry from "../../pages/landingPages/RTO/GSTDtlsEntry";
import VahanDataCorrectionApproval from "../../pages/landingPages/RTO/VahanDataCorrectionApproval";
import MachineCalibrationPending from "../../pages/landingPages/Machine/MachineCallibrationApproval";
import ApproveMachineAMCByRTO from "../../pages/landingPages/Machine/ApproveMachineAMCByRTO";
import MachineModificationApproval from "../../pages/landingPages/Machine/MachineModificationApproval";
import CenterMobileConfigurationApproval from "../../pages/landingPages/RTO/CenterMobileConfigurationApproval";
import EditPUCUser from "../../pages/landingPages/user/EditPUCUser";
import EditPUCCenterValidity from "../../pages/landingPages/user/EditPUCCenterValidity";
import PUCCenterMergeApproval from "../../pages/landingPages/PUCC Center/PUCCenterMergeApproval";
import PUCCenterRenewalStatus from "../../pages/landingPages/PUCC Center/PUCCenterRenewalStatus";
import TransferOfOwnershipApproval from "../../pages/landingPages/common/TransferOfOwnershipApproval";
import ApproveWorkChange from "../../pages/landingPages/PUCC Center/ApproveWorkPlaceChange";
import ApproveNewMachine from "../../pages/landingPages/Machine/ApproveNewMachine";
import CancelPUCCCenter from "../../pages/site-verifier/CancelPUCCCenter";
import MachineModificationApprovalSV from "../../pages/site-verifier/MachineModificationApproval";
import ApproveMachineAMCByPCB from "../../pages/landingPages/Machine/ApproveMachineAMCByPCB";
import IssuePUCCertificatePCB from "../../pages/landingPages/Reports/PCBVerifier/IssuedPUCCertificatePCB";
import MachineAMCReportPCB from "../../pages/landingPages/Reports/PCBVerifier/MachineAMCReportPCB";
import PuccHistoryAdmin from "../../pages/landingPages/Reports/Admin/PuccHistoryAdmin";
import PuccDetailsCodeAdmin from "../../pages/landingPages/Reports/Admin/PuccDetailsCodeAdmin";
import IssuePUCCertificateAdmin from "../../pages/landingPages/Reports/Admin/IssuedPUCCertificateAdmin";
import PUCCenterDetailedReportPageAdmin from "../../pages/landingPages/Reports/Admin/PucCenterDetailReportPageAdmin";
import PuccSummaryClassBasedAdmin from "../../pages/landingPages/Reports/Admin/PuccSummaryReportClassBasedAdmin";
import FeeCollectionReportAdmin from "../../pages/landingPages/Reports/Admin/FeeCollectionReportAdmin";
import FeeCollectionReportSummaryAdmin from "../../pages/landingPages/Reports/Admin/FeeCollectionReportSummaryAdmin";
import MachineAMCReportAdmin from "../../pages/landingPages/Reports/Admin/MachineAMCReportAdmin";
import EPollutionReportAdmin from "../../pages/landingPages/Reports/Admin/EPollutionReportAdmin";
import ZonalReportAdmin from "../../pages/landingPages/Reports/Admin/ZonalReportAdmin";
import IssuePUCCertificateCashier from "../../pages/landingPages/Reports/Cashier/IssuedPUCCertificateCashier";
import MachineAMCReportCashier from "../../pages/landingPages/Reports/Cashier/MachineAMCReportCashier";
import EPollutionReportCashier from "../../pages/landingPages/Reports/Cashier/EPollutionReportCashier";
import ZonalReportCashier from "../../pages/landingPages/Reports/Cashier/ZonalReportCashier";
import EPollutionReportPCB from "../../pages/landingPages/Reports/PCBVerifier/EPollutionReportPCB";
import ZonalReportPCB from "../../pages/landingPages/Reports/PCBVerifier/ZonalReportPCB";
import IssuePUCCertificateSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/IssuedPUCCertificateSiteVerifier";
import MachineAMCReportSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/MachineAMCReportSiteVerifier";
import EPollutionReportSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/EPollutionReportSiteVerifier";
import ZonalReportSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/ZonalReportSiteVerifier";
import PucCenterFeeCollectionSummaryReportAdmin from "../../pages/landingPages/Reports/Admin/PucCenterFeeCollectionSummaryReportAdmin";
import RegisteredPUCCCentersAdmin from "../../pages/landingPages/Reports/Admin/RegisteredPUCCCentersAdmin";
import PrintPUCCenterCertificateAdmin from "../../pages/landingPages/Reports/Admin/PrintPUCCenterCertificateAdmin";
import DailyAccountStatementReport from "../../pages/landingPages/Reports/PUCuser/DailyAccountStatementReportPUCuser";
import SiteVerificationReportAdmin from "../../pages/landingPages/Reports/Admin/SiteVerificationReportAdmin";
import PucCenterRenewalStatusReportAdmin from "../../pages/landingPages/Reports/Admin/PucCenterRenewalReportAdmin";
import AETSReportPUCAdmin from "../../pages/landingPages/Reports/Admin/AETSReportPUCAdmin";
import ValidExpirePUCReportAdmin from "../../pages/landingPages/Reports/Admin/ValidExpirePUCReportAdmin";
import PUCCCenterAplicationStatusReport from "../../pages/landingPages/Reports/Admin/PUCCCenterApplicationStatusReportAdmin";
import PUCCCenterAplicationPendencyReport from "../../pages/landingPages/Reports/Admin/PUCCCenterApplicationPendencyReportAdmin";
import MonthlyPUCCAppFeeStatusReport from "../../pages/landingPages/Reports/Admin/MonthlyPUCCCenterApplicationFeeStatusReportAdmin";
import PollutionCenterSummaryReport from "../../pages/landingPages/Reports/Admin/PollutionCenterMonthlyReportAdmin";
import SuspendedPucCenterReport from "../../pages/landingPages/Reports/Admin/SuspendedPucCenterReportAdmin";
import CanceledPucCenterReport from "../../pages/landingPages/Reports/Admin/CanceledPUCCenterReportAdmin";
import RegisterPUCCUserAdmin from "../../pages/landingPages/Reports/Admin/RegisteredPUCCUsersAdmin";
import RegisterPUCCUserCashier from "../../pages/landingPages/Reports/Cashier/RegisteredPUCCUsersCashier";
import RegisteredPUCCCentersCashier from "../../pages/landingPages/Reports/Cashier/RegisteredPUCCCentersCashier";
import SiteVerificationReportCashier from "../../pages/landingPages/Reports/Cashier/SiteVerificationReportCashier";
import PUCCCenterAplicationStatusReportCashier from "../../pages/landingPages/Reports/Cashier/PUCCCenterApplicationStatusReportCashier";
import PUCCCenterAplicationPendencyReportCashier from "../../pages/landingPages/Reports/Cashier/PuccCenterApplicationPendencyReportCashier";
import MonthlyPUCCAppFeeStatusReportCashier from "../../pages/landingPages/Reports/Cashier/MonthlyPUCCCenterApplicationFeeStatusReportCashier";
import PollutionCenterSummaryReportCashier from "../../pages/landingPages/Reports/Cashier/PollutionCenterMonthlyReportCashier";
import RegisterPUCCUserPCB from "../../pages/landingPages/Reports/PCBVerifier/RegisteredPUCCUsersPCB";
import RegisteredPUCCCentersPCB from "../../pages/landingPages/Reports/PCBVerifier/RegisteredPUCCCentersPCB";
import SiteVerificationReportPCB from "../../pages/landingPages/Reports/PCBVerifier/SiteVerificationReportPCB";
import SuperAdminDashboard from "../../pages/dashboard/SuperAdminDashboard";
import PUCCCenterAplicationStatusReportPCB from "../../pages/landingPages/Reports/PCBVerifier/PUCCCenterApplicationStatusReportPCB";
import PUCCCenterAplicationPendencyReportPCB from "../../pages/landingPages/Reports/PCBVerifier/PuccCenterApplicationPendencyReportPCB";
import MonthlyPUCCAppFeeStatusReportPCB from "../../pages/landingPages/Reports/PCBVerifier/MonthlyPUCCCenterApplicationFeeStatusReportPCB";
import PollutionCenterSummaryReportPCB from "../../pages/landingPages/Reports/PCBVerifier/PollutionCenterMonthlyReportPCB";
import RegisterPUCCUserSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/RegisteredPUCCUsersSiteVerifier";
import RegisteredPUCCCentersSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/RegisteredPUCCCentersSiteVerifier";
import SiteVerificationReportSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/SiteVerificationReportSiteVerifier";
import PUCCCenterAplicationStatusReportSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/PUCCCenterApplicationStatusReportSiteVerifier";
import PUCCCenterAplicationPendencyReportSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/PuccCenterApplicationPendencyReportSiteVerifier";
import MonthlyPUCCAppFeeStatusReportSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/MonthlyPUCCCenterApplicationFeeStatusReportSiteVerifier";
import PollutionCenterSummaryReportSiteVerifier from "../../pages/landingPages/Reports/SiteVerifier/PollutionCenterMonthlyReportSiteVerifier";
import DownloadPUCCertificatePage from "../../pages/landingPages/Download/DownloadPUCCertificatePage";
import PortalAdminDashboard from "../../pages/dashboard/PortalAdminDashboard";
import IssuedPUCCCertificates from "../../pages/landingPages/Reports/PortalAdmin/IssuedPUCCCertificates";
import RegisterPUCCUser from "../../pages/landingPages/Reports/PortalAdmin/RegisteredPUCCUser";
import RegisteredPUCCCenter from "../../pages/landingPages/Reports/PortalAdmin/RegisteredPucCenter";
import SiteVerificationReport from "../../pages/landingPages/Reports/PortalAdmin/SiteVerificationReport";
import AuditTrail from "../../pages/landingPages/Reports/PortalAdmin/AuditTrail";
import PcbUserDashboard from "../../pages/dashboard/PcbUserDashboard";
import CreateUserPage from "../../pages/menus/pcb-user/CreateUserPage";
import CreateManufacturerPage from "../../pages/menus/pcb-user/CreateManufacturerPage";
import EditManufacturerPage from "../../pages/menus/pcb-user/EditManufacturerPage";
import CreateModelPage from "../../pages/menus/pcb-user/CreateModelPage";
import EditManufacturerModelPage from "../../pages/menus/pcb-user/EditManufacturerModelPage";
import InsertTypeApprovalPage from "../../pages/menus/pcb-user/InsertTypeApprovalPage";
import EditTypeApprovalPage from "../../pages/menus/pcb-user/EditTypeApprovalPage";
import ManufacturerApiConfigPage from "../../pages/menus/pcb-user/ManufacturerApiConfigPage";
import CertificateFeeReport from "../../pages/landingPages/Reports/PCB_User/CertificateFeeReport";
import CertificateIssuedGovtFeesReport from "../../pages/landingPages/Reports/PCB_User/CertificateIssuedGovtFeesReport";
import DownloadInspectionReport from "../../pages/landingPages/Reports/PCB_User/DownloadInspectionReport";
import PucCenterApplicationReport from "../../pages/landingPages/Reports/PCB_User/PucCenterApplicationReport";
import PucCentreCertificateIssueDetailsReport from "../../pages/landingPages/Reports/PCB_User/PucCentreCertificateIssueDetailsReport";
import PucCentreSummaryReport from "../../pages/landingPages/Reports/PCB_User/PucCentreSummaryReport";
import PucRevenueReport from "../../pages/landingPages/Reports/PCB_User/PucRevenueReport";
import RechargeReport from "../../pages/landingPages/Reports/PCB_User/RechargeReport";
import HqConsolidatedReport from "../../pages/landingPages/Reports/PCB_User/HqConsolidatedReport";
import PuccDarpanReport from "../../pages/landingPages/Reports/PCB_User/PuccDarpanReport";
import VahanDarpanReport from "../../pages/landingPages/Reports/PCB_User/VahanDarpanReport";
import AETSDetailsReport from "../../pages/landingPages/Reports/PCB_User/AETSDetailsReport";
import CertificateIssueExemptedVehicle from "../../pages/menus/PCB_User/CertificateIssueExemptedVehicle";

import MachineAmcOEM from "../../pages/landingPages/Machine/MachineAmcOEM";
import MachineCalibration from "../../pages/landingPages/Machine/MachineCalibration";
import MachineCalibrationOEM from "../../pages/landingPages/Machine/MachineCalibrationOEM";
import MachineCalibrationApprovePCB from "../../pages/landingPages/Machine/MachineCalibrationApprovePCB";

import ApproveManufacturerModelDtls from "../../pages/landingPages/Manufacturer/ApproveManufacturerModelDtls";
import CreateManufacturedModel from "../../pages/landingPages/Manufacturer/CreateManufacturedModel";
import EditManufacturerModelDtls from "../../pages/landingPages/Manufacturer/EditManufacturerModelDtls";
import EditManufacturerSerialDtls from "../../pages/landingPages/Manufacturer/EditManufacturerSerialDtls";
import ManufacturerApiConfiguration from "../../pages/landingPages/Manufacturer/ManufacturerApiConfiguration";
import ManufacturerApiConfigurationModelWise from "../../pages/landingPages/Manufacturer/ManufacturerApiConfigurationModelWise";
import CreateUserPageSA from "../../pages/menus/SuperAdmin/CreateUserPage";
import InsertNotification from "../../pages/menus/SuperAdmin/InsertNotificationPage";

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
          <Route path="/download-puc-certificate" element={<DownloadPUCCertificatePage />} />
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
            <Route path="/admin-dashboard/cancel-puc-user" element={<CancelPUCCUser/>} />
            <Route path="/admin-dashboard/approve-renewal-request" element={<ApproveRenewalRequest/>} />
            <Route path="/admin-dashboard/block-puc-user" element={<BlockPUCUser/>} />
            <Route path="/admin-dashboard/gst-approval" element={<GSTApproval/>} />
            <Route path="/admin-dashboard/gst-dtls-rto" element={<GSTDtlsEntry/>} />
            <Route path="/admin-dashboard/vahan-data-correction-approval" element={<VahanDataCorrectionApproval/>} />
            <Route path="/admin-dashboard/machine-callibration-approval" element={<MachineCalibrationPending/>} />
            <Route path="/admin-dashboard/machine-amc-approval" element={<ApproveMachineAMCByRTO/>} />
            <Route path="/admin-dashboard/machine-modification-approval" element={<MachineModificationApproval/>} />
            <Route path="/admin-dashboard/center-mobile-configuration" element={<CenterMobileConfigurationApproval/>} />
            <Route path="/admin-dashboard/edit-puc-user" element={<EditPUCUser/>} />
            <Route path="/admin-dashboard/edit-puc-center-validity" element={<EditPUCCenterValidity/>} />
            <Route path="/admin-dashboard/merge-puc-approval" element={<PUCCenterMergeApproval/>} />
            <Route path="/admin-dashboard/puc-renewal-status" element={<PUCCenterRenewalStatus/>} />
            <Route path="/admin-dashboard/transfer-of-ownership-approval" element={<TransferOfOwnershipApproval/>} />
            <Route path="/admin-dashboard/work-place-change-approval" element={<ApproveWorkChange/>} />
            <Route path="/admin-dashboard/approve-new-machine" element={<ApproveNewMachine/>} />
            <Route path="/admin-dashboard/pucc-history" element={<PuccHistoryAdmin/>} />
            <Route path="/admin-dashboard/puc-center-dtls-code-based" element={<PuccDetailsCodeAdmin/>} />
            <Route path="/admin-dashboard/puc-certificates-issued" element={<IssuePUCCertificateAdmin/>} />
            <Route path="/admin-dashboard/puc-center-dtl-report" element={<PUCCenterDetailedReportPageAdmin/>} />
            <Route path="/admin-dashboard/puc-summary-report-class-based" element={<PuccSummaryClassBasedAdmin/>} />
            <Route path="/admin-dashboard/puc-center-fee-collection-report" element={<FeeCollectionReportAdmin/>} />
            <Route path="/admin-dashboard/e-pollution-report" element={<EPollutionReportAdmin/>} />
            <Route path="/admin-dashboard/zonal-monthly-report" element={<ZonalReportAdmin/>} />
            <Route path="/admin-dashboard/callibration-dtls-report" element={<MachineAMCReportAdmin/>} />
            <Route path="/admin-dashboard/puc-center-fee-collection-summary" element={<PucCenterFeeCollectionSummaryReportAdmin/>} />
            <Route path="/admin-dashboard/registered-puc-users" element={<RegisterPUCCUserAdmin/>} />
            <Route path="/admin-dashboard/registered-pucc-center-reports" element={<RegisteredPUCCCentersAdmin/>} />
            <Route path="/admin-dashboard/print-puc-center-certificate" element={<PrintPUCCenterCertificateAdmin/>} />
            <Route path="/admin-dashboard/daily-account-statement-rpt" element={<DailyAccountStatementReport/>} />
            <Route path="/admin-dashboard/site-verification-report" element={<SiteVerificationReportAdmin/>} />
            <Route path="/admin-dashboard/puc-center-renewal" element={<PucCenterRenewalStatusReportAdmin/>} />
            <Route path="/admin-dashboard/aets-puc-revenue-dtls-report" element={<AETSReportPUCAdmin/>} />
            <Route path="/admin-dashboard/valid-expired-pucc-report" element={<ValidExpirePUCReportAdmin/>} />
            <Route path="/admin-dashboard/application-status-report" element={<PUCCCenterAplicationStatusReport/>} />
            <Route path="/admin-dashboard/application-pendency-report" element={<PUCCCenterAplicationPendencyReport/>} />
            <Route path="/admin-dashboard/monthly-pucc-app-fee-status-report" element={<MonthlyPUCCAppFeeStatusReport/>} />
            <Route path="/admin-dashboard/pollution-center-performance-report" element={<PollutionCenterSummaryReport/>} />
            <Route path="/admin-dashboard/suspended-pucc-center-report" element={<SuspendedPucCenterReport/>} />
            <Route path="/admin-dashboard/cancelled-pucc-center-report" element={<CanceledPucCenterReport/>} />
          </Route>

          {/* CASHIER ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["CASHIER"]} />}>
            <Route path="/cashier-dashboard" element={<CashierDashboard />} />
            <Route path="/cashier-dashboard/fees-collect" element={<FeeCollectMenu />} />
            <Route path="/cashier-dashboard/puc-certificates-issued" element={<IssuePUCCertificateCashier />} />
            <Route path="/cashier-dashboard/callibration-dtls-report" element={<MachineAMCReportCashier />} />
            <Route path="/cashier-dashboard/e-pollution-report" element={<EPollutionReportCashier />} />
            <Route path="/cashier-dashboard/zonal-monthly-report" element={<ZonalReportCashier />} />
            <Route path="/cashier-dashboard/registered-puc-users" element={<RegisterPUCCUserCashier />} />
            <Route path="/cashier-dashboard/registered-pucc-center-reports" element={<RegisteredPUCCCentersCashier />} />
            <Route path="/cashier-dashboard/site-verification-report" element={<SiteVerificationReportCashier />} />
            <Route path="/cashier-dashboard/application-status-report" element={<PUCCCenterAplicationStatusReportCashier />} />
            <Route path="/cashier-dashboard/application-pendency-report" element={<PUCCCenterAplicationPendencyReportCashier />} />
            <Route path="/cashier-dashboard/monthly-pucc-app-fee-status-report" element={<MonthlyPUCCAppFeeStatusReportCashier />} />
            <Route path="/cashier-dashboard/pollution-center-performance-report" element={<PollutionCenterSummaryReportCashier />} />
          </Route>

          {/* PCB VERIFIER ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["PCB_VERIFIER"]} />}>
            <Route path="/pcb-verifier-dashboard" element={<PcbVerifierDashboard />} />
            <Route path="/pcb-verifier-dashboard/pcb-verification-status" element={<PcbVerificationStatus />} />
            <Route path="/pcb-verifier-dashboard/approve-machine-amc-pcb" element={<ApproveMachineAMCByPCB />} />
            <Route path="/pcb-verifier-dashboard/puc-certificates-issued" element={<IssuePUCCertificatePCB/>} />
            <Route path="/pcb-verifier-dashboard/callibration-dtls-report" element={<MachineAMCReportPCB/>} />
            <Route path="/pcb-verifier-dashboard/e-pollution-report" element={<EPollutionReportPCB/>} />
            <Route path="/pcb-verifier-dashboard/zonal-monthly-report" element={<ZonalReportPCB/>} />
            <Route path="/pcb-verifier-dashboard/registered-puc-users" element={<RegisterPUCCUserPCB/>} />
            <Route path="/pcb-verifier-dashboard/registered-pucc-center-reports" element={<RegisteredPUCCCentersPCB/>} />
            <Route path="/pcb-verifier-dashboard/site-verification-report" element={<SiteVerificationReportPCB/>} />
            <Route path="/pcb-verifier-dashboard/application-status-report" element={<PUCCCenterAplicationStatusReportPCB/>} />
            <Route path="/pcb-verifier-dashboard/application-pendency-report" element={<PUCCCenterAplicationPendencyReportPCB/>} />
            <Route path="/pcb-verifier-dashboard/monthly-pucc-app-fee-status-report" element={<MonthlyPUCCAppFeeStatusReportPCB/>} />
            <Route path="/pcb-verifier-dashboard/pollution-center-performance-report" element={<PollutionCenterSummaryReportPCB/>} />
          </Route>

          {/* SITE VERIFIER ONLY ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["SITE_VERIFIER"]} />}>
            <Route path="/site-verifier-dashboard" element={<SiteVerifierDashboard />} />
            <Route path="/site-verifier-dashboard/site-inspection" element={<SiteInspectionMenu />} />
            <Route path="/site-verifier-dashboard/cancel-pucc-center" element={<CancelPUCCCenter />} />
            <Route path="/site-verifier-dashboard/machine-modification-approval" element={<MachineModificationApprovalSV />} />
            <Route path="/site-verifier-dashboard/puc-certificates-issued" element={<IssuePUCCertificateSiteVerifier />} />
            <Route path="/site-verifier-dashboard/callibration-dtls-report" element={<MachineAMCReportSiteVerifier />} />
            <Route path="/site-verifier-dashboard/e-pollution-report" element={< EPollutionReportSiteVerifier/>} />
            <Route path="/site-verifier-dashboard/zonal-monthly-report" element={< ZonalReportSiteVerifier/>} />
            <Route path="/site-verifier-dashboard/registered-puc-users" element={< RegisterPUCCUserSiteVerifier/>} />
            <Route path="/site-verifier-dashboard/registered-pucc-center-reports" element={< RegisteredPUCCCentersSiteVerifier/>} />
            <Route path="/site-verifier-dashboard/site-verification-report" element={< SiteVerificationReportSiteVerifier/>} />
            <Route path="/site-verifier-dashboard/application-status-report" element={<PUCCCenterAplicationStatusReportSiteVerifier />} />
            <Route path="/site-verifier-dashboard/application-pendency-report" element={<PUCCCenterAplicationPendencyReportSiteVerifier />} />
            <Route path="/site-verifier-dashboard/monthly-pucc-app-fee-status-report" element={<MonthlyPUCCAppFeeStatusReportSiteVerifier />} />
            <Route path="/site-verifier-dashboard/pollution-center-performance-report" element={<PollutionCenterSummaryReportSiteVerifier />} />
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
            <Route path="pucc-dashboard/puc-center-merge" element={<PucCenterMerge/>}/>
            <Route path="pucc-dashboard/machine-amc-update-request" element={<MachineAMCUpdateRequest/>}/>
            <Route path="pucc-dashboard/pollution-center-performance-report" element={<PollutionCenterSummaryReport/>}/>
          </Route>

          {/* PORTAL ADMIN ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["PORTAL_ADMIN"]}/>}>
            <Route path="/portal-admin-dashboard" element={<PortalAdminDashboard/>}/>
            <Route path="/portal-admin-dashboard/pucc-certificates-issued" element={<IssuedPUCCCertificates/>}/>
            <Route path="/portal-admin-dashboard/registered-pucc-user" element={<RegisterPUCCUser/>}/>
            <Route path="/portal-admin-dashboard/register-pucc-center-reports" element={<RegisteredPUCCCenter/>}/>
            <Route path="/portal-admin-dashboard/site-verification-report" element={<SiteVerificationReport/>}/>
            <Route path="/portal-admin-dashboard/audit-trail" element={<AuditTrail/>}/>
          </Route>

          {/* PCB USER ROUTES */}
          <Route element={<ProtectedRoute allowedRoles={["PCB_USER"]}/>}>
            <Route path="/pcb-user-dashboard" element={<PcbUserDashboard/>}/>
            <Route path="/pcb-user-dashboard/create-user" element={<CreateUserPage/>}/>
            <Route path="/pcb-user-dashboard/create-manufacturer" element={<CreateManufacturerPage/>}/>
            <Route path="/pcb-user-dashboard/edit-manufacturer" element={<EditManufacturerPage/>}/>
            <Route path="/pcb-user-dashboard/create-model" element={<CreateModelPage/>}/>
            <Route path="/pcb-user-dashboard/edit-manufacturer-model" element={<EditManufacturerModelPage/>}/>
            <Route path="/pcb-user-dashboard/insert-type-approval" element={<InsertTypeApprovalPage/>}/>
            <Route path="/pcb-user-dashboard/edit-type-approval" element={<EditTypeApprovalPage/>}/>
            <Route path="/pcb-user-dashboard/manufacturer-api-config" element={<ManufacturerApiConfigPage/>}/>
            <Route path="/pcb-user-dashboard/certificate-fee-report" element={<CertificateFeeReport/>}/>
            <Route path="/pcb-user-dashboard/certificate-issued-govt-fees-report" element={<CertificateIssuedGovtFeesReport/>}/>
            <Route path="/pcb-user-dashboard/download-inspection-report" element={<DownloadInspectionReport/>}/>
            <Route path="/pcb-user-dashboard/puc-center-application-report" element={<PucCenterApplicationReport/>}/>
            <Route path="/pcb-user-dashboard/puc-centre-certificate-issue-details-report" element={<PucCentreCertificateIssueDetailsReport/>}/>
            <Route path="/pcb-user-dashboard/puc-centre-summary-report" element={<PucCentreSummaryReport/>}/>
            <Route path="/pcb-user-dashboard/puc-revenue-report" element={<PucRevenueReport/>}/>
            <Route path="/pcb-user-dashboard/recharge-report" element={<RechargeReport/>}/>
            <Route path="/pcb-user-dashboard/hq-consolidated-report" element={<HqConsolidatedReport/>}/>
            <Route path="/pcb-user-dashboard/pucc-darpan-report" element={<PuccDarpanReport/>}/>
            <Route path="/pcb-user-dashboard/vahan-darpan-report" element={<VahanDarpanReport/>}/>
            <Route path="/pcb-user-dashboard/aets-details-report" element={<AETSDetailsReport/>}/>
            <Route path="/pcb-user-dashboard/certificate-issue-exempted" element={<CertificateIssueExemptedVehicle/>}/>

            {/* Machine Routes */}
            <Route path="/pcb-user-dashboard/machine/amc-oem" element={<MachineAmcOEM/>}/>
            <Route path="/pcb-user-dashboard/machine/calibration" element={<MachineCalibration/>}/>
            <Route path="/pcb-user-dashboard/machine/calibration-oem" element={<MachineCalibrationOEM/>}/>
            <Route path="/pcb-user-dashboard/machine/calibration-approve-pcb" element={<MachineCalibrationApprovePCB/>}/>

            {/* Manufacturer Routes */}
            <Route path="/pcb-user-dashboard/manufacturer/approve-model" element={<ApproveManufacturerModelDtls/>}/>
            <Route path="/pcb-user-dashboard/manufacturer/create-model" element={<CreateManufacturedModel/>}/>
            <Route path="/pcb-user-dashboard/manufacturer/edit-model" element={<EditManufacturerModelDtls/>}/>
            <Route path="/pcb-user-dashboard/manufacturer/edit-serial" element={<EditManufacturerSerialDtls/>}/>
            <Route path="/pcb-user-dashboard/manufacturer/api-config" element={<ManufacturerApiConfiguration/>}/>
            <Route path="/pcb-user-dashboard/manufacturer/api-config-model" element={<ManufacturerApiConfigurationModelWise/>}/>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["SUPER_ADMIN"]} />}>
            <Route path="/super-admin-dashboard" element={<SuperAdminDashboard/>}/>
            <Route path="/super-admin-dashboard/create-user" element={<CreateUserPageSA/>}/>
            <Route path="/super-admin-dashboard/insert-notification" element={<InsertNotification/>}/>
          </Route>

        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;