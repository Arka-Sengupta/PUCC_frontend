# PUCC Frontend — Pollution Under Control Certificate Management System

> **A comprehensive, role-based web portal for managing Pollution Under Control (PUC) certificate issuance, verification, and administration across India, built for the Ministry of Road Transport & Highways (MoRTH) / Regional Transport Offices (RTOs).**

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack & Dependencies](#tech-stack--dependencies)
   - [Core Libraries](#core-libraries)
   - [UI & Styling](#ui--styling)
   - [Data Visualization](#data-visualization)
   - [State Management & Data Fetching](#state-management--data-fetching)
   - [HTTP Client](#http-client)
   - [User Feedback & Notifications](#user-feedback--notifications)
   - [Miscellaneous](#miscellaneous)
   - [Dev Dependencies](#dev-dependencies)
3. [Project Architecture](#project-architecture)
   - [Directory Structure](#directory-structure)
   - [Entry Point & Bootstrap](#entry-point--bootstrap)
   - [Routing Architecture](#routing-architecture)
   - [Authentication & Authorization](#authentication--authorization)
   - [Layout System](#layout-system)
   - [API Layer](#api-layer)
4. [User Roles](#user-roles)
5. [Pages — Complete Reference](#pages--complete-reference)
   - [Public Pages](#public-pages)
   - [Admin Dashboard & Pages](#admin-dashboard--pages)
   - [Cashier Dashboard & Pages](#cashier-dashboard--pages)
   - [PCB Verifier Dashboard & Pages](#pcb-verifier-dashboard--pages)
   - [Site Verifier Dashboard & Pages](#site-verifier-dashboard--pages)
   - [PUC Center User Dashboard & Pages](#puc-center-user-dashboard--pages)
   - [Portal Admin Dashboard & Pages](#portal-admin-dashboard--pages)
   - [PCB User Dashboard & Pages](#pcb-user-dashboard--pages)
   - [Super Admin Dashboard & Pages](#super-admin-dashboard--pages)
6. [Components — Complete Reference](#components--complete-reference)
   - [Common Components](#common-components)
   - [Chart Components](#chart-components)
   - [Dashboard Components](#dashboard-components)
   - [Map Components](#map-components)
7. [Services — Complete Reference](#services--complete-reference)
   - [Chat Service](#chat-service)
   - [Common Services](#common-services)
   - [Landing Services](#landing-services)
   - [Menu Services](#menu-services)
8. [Type Definitions & Interfaces](#type-definitions--interfaces)
9. [Stylesheets — Complete Reference](#stylesheets--complete-reference)
10. [Static Assets](#static-assets)
    - [Images](#images)
    - [GeoJSON Map Data](#geojson-map-data)
    - [Videos](#videos)
    - [Documents](#documents)
    - [Application Binary](#application-binary)
11. [Configuration Files](#configuration-files)
12. [Build & Development Scripts](#build--development-scripts)
13. [Getting Started](#getting-started)
14. [Environment & API Configuration](#environment--api-configuration)

---

## Project Overview

The **PUCC Frontend** is a government-scale single-page application (SPA) that digitizes the entire lifecycle of Pollution Under Control (PUC) certificate management in India. The system serves **8 distinct user roles** — from PUC Center operators issuing certificates to Super Administrators managing the entire platform.

### Key Capabilities

| Domain | Features |
|--------|----------|
| **PUC Center Registration** | Multi-step center registration, document upload, application tracking |
| **Certificate Issuance** | Issue, reprint, and download PUC certificates |
| **Machine Management** | Add/edit machines, AMC updates, calibration tracking, modification approvals |
| **Payment Processing** | Online PUCC payments, vehicle payments, fine receipt downloads, fee collection |
| **Verification Workflows** | Document verification, site inspection, PCB verification, multi-level approval chains |
| **Reporting** | 30+ report types including PUCC history, fee collection, e-pollution, zonal, AETS, Darpan reports |
| **Geographic Visualization** | Interactive D3.js maps for all 36 Indian states and union territories |
| **Administration** | User management, GST handling, Vahan data correction, workplace changes, ownership transfers |
| **AI Chatbot** | Built-in FAQ chatbot for user guidance |

---

## Tech Stack & Dependencies

### Core Libraries

| Library | Version | Purpose |
|---------|---------|---------|
| **React** | `^19.2.6` | UI library — latest React 19 with concurrent features |
| **React DOM** | `^19.2.6` | DOM rendering for React |
| **React Router DOM** | `^7.15.1` | Client-side routing with `BrowserRouter`, `Routes`, `Route`, `Navigate`, `Outlet`, `Link`, `useNavigate` |
| **TypeScript** | `~6.0.2` | Static typing — targets ES2023 with bundler module resolution |
| **Vite** | `^8.0.12` | Build tool and dev server with HMR |

### UI & Styling

| Library | Version | Purpose |
|---------|---------|---------|
| **Bootstrap** | `^5.3.8` | CSS framework — grid system, modals (`Modal.getInstance`, `Modal`), forms, buttons, utilities |
| **Tailwind CSS** | `^4.3.0` | Utility-first CSS (via `@tailwindcss/vite` plugin `^4.3.0`) |
| **React Icons** | `^5.6.0` | Icon library — uses `FaRupeeSign`, `FaUserCheck`, `FaSignOutAlt`, `FaBars`, `FaChevronDown`, `FaUserCircle`, `FaPowerOff`, `FaWrench`, `FaIndustry`, `FaEnvelope`, `FaEdit`, `FaClock`, `FaFileAlt`, `FaCheck`, `FaUserEdit`, `FaUserAltSlash`, `FaPlusSquare`, `FaScroll`, `FaRegQuestionCircle`, `FaCar`, `FaPlus`, `FaCheckCircle` (from `react-icons/fa`); `GrDocumentVerified` (from `react-icons/gr`); `MdDashboard`, `MdOutlineVerified`, `MdOutlineCancel`, `MdAutorenew`, `MdEditLocationAlt`, `MdMiscellaneousServices` (from `react-icons/md`); `SiTicktick` (from `react-icons/si`); `PiUserSwitch` (from `react-icons/pi`); `TbReportSearch` (from `react-icons/tb`); `IoLogoAndroid` (from `react-icons/io`) |
| **Motion** (Framer Motion) | `^12.42.2` | Animation library for smooth transitions and micro-interactions |

### Data Visualization

| Library | Version | Purpose |
|---------|---------|---------|
| **Recharts** | `^3.8.1` | React charting library — `BarChart`, `Bar`, `PieChart`, `Pie`, `Cell`, `Tooltip`, `Legend`, `ResponsiveContainer`, `CartesianGrid`, `XAxis`, `YAxis` |
| **D3.js** | `^7.9.0` | Geographic data visualization — `d3.geoMercator()`, `d3.geoPath()`, `d3.select()`, `d3.json()` for rendering interactive SVG maps from GeoJSON data |

### State Management & Data Fetching

| Library | Version | Purpose |
|---------|---------|---------|
| **Redux Toolkit** (`@reduxjs/toolkit`) | `^2.11.2` | State management (store configured, available for use) |
| **React Redux** | `^9.2.0` | React bindings for Redux |
| **TanStack React Query** (`@tanstack/react-query`) | `^5.100.10` | Server-state management and data fetching (configured as dependency) |

### HTTP Client

| Library | Version | Purpose |
|---------|---------|---------|
| **Axios** | `^1.16.1` | HTTP client with interceptors for JWT Bearer token injection |

### User Feedback & Notifications

| Library | Version | Purpose |
|---------|---------|---------|
| **SweetAlert2** | `^11.26.25` | Beautiful, customizable alert dialogs (`Swal.fire()`) for confirmations and notifications |
| **React Toastify** | `^11.1.0` | Toast notifications for success/error/info messages |

### Miscellaneous

| Library | Version | Purpose |
|---------|---------|---------|
| **React PDF** | `^10.4.1` | PDF rendering in browser (for viewing PUC User Manual, certificates, etc.) |

### Dev Dependencies

| Library | Version | Purpose |
|---------|---------|---------|
| `@vitejs/plugin-react` | `^6.0.1` | Vite plugin for React (JSX transform, Fast Refresh) |
| `@eslint/js` | `^10.0.1` | ESLint core JS rules |
| `eslint` | `^10.3.0` | JavaScript/TypeScript linter |
| `eslint-plugin-react-hooks` | `^7.1.1` | Rules of Hooks enforcement |
| `eslint-plugin-react-refresh` | `^0.5.2` | Validates React Refresh boundaries |
| `typescript-eslint` | `^8.59.2` | TypeScript ESLint integration |
| `globals` | `^17.6.0` | Global variable definitions for ESLint |
| `@types/react` | `^19.2.14` | TypeScript definitions for React |
| `@types/react-dom` | `^19.2.3` | TypeScript definitions for React DOM |
| `@types/react-router-dom` | `^5.3.3` | TypeScript definitions for React Router |
| `@types/bootstrap` | `^5.2.10` | TypeScript definitions for Bootstrap JS API |
| `@types/d3` | `^7.4.3` | TypeScript definitions for D3.js |
| `@types/geojson` | `^7946.0.16` | TypeScript definitions for GeoJSON spec |
| `@types/node` | `^24.12.3` | TypeScript definitions for Node.js |

---

## Project Architecture

### Directory Structure


```
├── public
│   └── favicon.svg
├── src
│   ├── api
│   │   ├── api.ts
│   │   └── base.ts
│   ├── app
│   │   └── routes
│   │       ├── AppRoutes.tsx
│   │       └── ProtectedRoutes.tsx
│   ├── assets
│   │   ├── app
│   │   │   └── puc-center-app.apk
│   │   ├── geoJSONs
│   │   │   ├── Andaman.json
│   │   │   ├── AndhraPradesh.json
│   │   │   ├── Arunachal.json
│   │   │   ├── Assam.json
│   │   │   ├── Bihar.json
│   │   │   ├── Chandigarh.json
│   │   │   ├── Chhattisgarh.json
│   │   │   ├── Dadra.json
│   │   │   ├── Daman.json
│   │   │   ├── Delhi.json
│   │   │   ├── Goa.json
│   │   │   ├── Gujrat.json
│   │   │   ├── Haryana.json
│   │   │   ├── Himanchal.json
│   │   │   ├── JammuAndKashmir.json
│   │   │   ├── Jharkhand.json
│   │   │   ├── Karnataka.json
│   │   │   ├── Kerala.json
│   │   │   ├── Lakshadweep.json
│   │   │   ├── MadhyaPradesh.json
│   │   │   ├── Maharashtra.json
│   │   │   ├── Manipur.json
│   │   │   ├── Meghalaya.json
│   │   │   ├── Mizoram.json
│   │   │   ├── Nagaland.json
│   │   │   ├── Orissa.json
│   │   │   ├── Puducherry.json
│   │   │   ├── Punjab.json
│   │   │   ├── Rajasthan.json
│   │   │   ├── Sikkim.json
│   │   │   ├── TamilNadu.json
│   │   │   ├── Telangana.json
│   │   │   ├── Tripura.json
│   │   │   ├── UttarPradesh.json
│   │   │   ├── Uttarakhand.json
│   │   │   ├── WestBengal.json
│   │   │   └── in.json
│   │   ├── images
│   │   │   ├── Sanchar_Banne.jpg
│   │   │   ├── ashok.png
│   │   │   ├── digital_india.png
│   │   │   ├── digital_india1.png
│   │   │   ├── e_challan.png
│   │   │   ├── indiaGovIn_logo.png
│   │   │   ├── irda.jpg
│   │   │   ├── morth_logo.png
│   │   │   ├── nic-logo.png
│   │   │   ├── pucc_logo.png
│   │   │   ├── sarathi-logo-WB.png
│   │   │   └── vahan-logo-WB.png
│   │   ├── styles
│   │   │   ├── ChatBot.css
│   │   │   ├── D3Styles.css
│   │   │   ├── Pagination.css
│   │   │   ├── SocialDrawer.css
│   │   │   ├── button.css
│   │   │   ├── card.css
│   │   │   ├── carousel.css
│   │   │   ├── chart.css
│   │   │   ├── dashboardmenu.css
│   │   │   ├── footer.css
│   │   │   ├── header-main.css
│   │   │   ├── header-top.css
│   │   │   ├── important-links.css
│   │   │   ├── login.css
│   │   │   ├── navbar.css
│   │   │   └── upload-doc.css
│   │   ├── videos
│   │   │   └── PuccVideoNoSound_gwr_video_mvp.mp4
│   │   ├── PUC-UserManual.pdf
│   │   ├── dummy.pdf
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components
│   │   ├── charts
│   │   │   ├── BarChartComponent.tsx
│   │   │   └── PieChartComponent.tsx
│   │   ├── common
│   │   │   ├── ChatBot.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── HeaderMain.tsx
│   │   │   ├── HeaderTop.tsx
│   │   │   ├── HeroCarousel.tsx
│   │   │   ├── ImportantLinks.tsx
│   │   │   ├── LoginModel.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Pagination.tsx
│   │   │   ├── PuccMenuBar.tsx
│   │   │   ├── PuccStatisticsCards.tsx
│   │   │   ├── SocialDrawer.tsx
│   │   │   └── UserDetailTable.tsx
│   │   ├── dashboard
│   │   │   └── DashboardCharts.tsx
│   │   └── maps
│   │       ├── AndamanMap.tsx
│   │       ├── AndhraPradeshMap.tsx
│   │       ├── ArunachalMap.tsx
│   │       ├── AssamMap.tsx
│   │       ├── BiharMap.tsx
│   │       ├── ChandigarhMap.tsx
│   │       ├── ChhattisgarhMap.tsx
│   │       ├── DadraMap.tsx
│   │       ├── DamanMap.tsx
│   │       ├── DelhiMap.tsx
│   │       ├── GoaMap.tsx
│   │       ├── GujratMap.tsx
│   │       ├── HaryanaMap.tsx
│   │       ├── HimanchalMap.tsx
│   │       ├── IndiaMap.tsx
│   │       ├── JammuAndKashmirMap.tsx
│   │       ├── JharkhandMap.tsx
│   │       ├── KarnatakaMap.tsx
│   │       ├── KeralaMap.tsx
│   │       ├── LakshadweepMap.tsx
│   │       ├── MadhyaPradeshMap.tsx
│   │       ├── MaharashtraMap.tsx
│   │       ├── ManipurMap.tsx
│   │       ├── MeghalayaMap.tsx
│   │       ├── MizoramMap.tsx
│   │       ├── NagalandMap.tsx
│   │       ├── OrissaMap.tsx
│   │       ├── PuducherryMap.tsx
│   │       ├── PunjabMap.tsx
│   │       ├── RajasthanMap.tsx
│   │       ├── SikkimMap.tsx
│   │       ├── TamilNaduMap.tsx
│   │       ├── TelanganaMap.tsx
│   │       ├── TripuraMap.tsx
│   │       ├── UttarPradeshMap.tsx
│   │       ├── UttarakhandMap.tsx
│   │       └── WestBengalMap.tsx
│   ├── config
│   ├── constants
│   ├── features
│   │   └── auth
│   │       ├── components
│   │       │   └── LoginModal.tsx
│   │       ├── types
│   │       │   └── auth.types.ts
│   │       └── utils
│   │           └── captcha.ts
│   ├── hooks
│   ├── interfaces
│   │   └── landing
│   │       └── loginInterfaces
│   │           └── LonginResponse
│   ├── layouts
│   │   └── PublicLayout.tsx
│   ├── pages
│   │   ├── dashboard
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── CashierDashboard.tsx
│   │   │   ├── PcbUserDashboard.tsx
│   │   │   ├── PcbVerifierDashboard.tsx
│   │   │   ├── PortalAdminDashboard.tsx
│   │   │   ├── PuccDashboard.tsx
│   │   │   ├── SiteVerifierDashboard.tsx
│   │   │   └── SuperAdminDashboard.tsx
│   │   ├── landingPages
│   │   │   ├── Download
│   │   │   │   ├── DownloadPUCCertificatePage.tsx
│   │   │   │   └── PUCCertificateHomePage.tsx
│   │   │   ├── Machine
│   │   │   │   ├── ApproveMachineAMCByPCB.tsx
│   │   │   │   ├── ApproveMachineAMCByRTO.tsx
│   │   │   │   ├── ApproveNewMachine.tsx
│   │   │   │   ├── AraiEquipmentPage.tsx
│   │   │   │   ├── MachineAMCUpdateRequest.tsx
│   │   │   │   ├── MachineAmcOEM.tsx
│   │   │   │   ├── MachineCalibration.tsx
│   │   │   │   ├── MachineCalibrationApprovePCB.tsx
│   │   │   │   ├── MachineCalibrationOEM.tsx
│   │   │   │   ├── MachineCallibrationApproval.tsx
│   │   │   │   ├── MachineDetailsAdd.tsx
│   │   │   │   ├── MachineDetailsEdit.tsx
│   │   │   │   ├── MachineDetailsEditPending.tsx
│   │   │   │   └── MachineModificationApproval.tsx
│   │   │   ├── Manufacturer
│   │   │   │   ├── ApproveManufacturerModelDtls.tsx
│   │   │   │   ├── CreateManufacturedModel.tsx
│   │   │   │   ├── EditManufacturerModelDtls.tsx
│   │   │   │   ├── EditManufacturerSerialDtls.tsx
│   │   │   │   ├── ManufacturerApiConfiguration.tsx
│   │   │   │   └── ManufacturerApiConfigurationModelWise.tsx
│   │   │   ├── Notification
│   │   │   │   └── NotificationPage.tsx
│   │   │   ├── PUCC Center
│   │   │   │   ├── ApproveWorkPlaceChange.tsx
│   │   │   │   ├── CenterMobileConfigPage.tsx
│   │   │   │   ├── DownloadWorkPlaceChangeApp.tsx
│   │   │   │   ├── OwnerShipTransferStatusCheck.tsx
│   │   │   │   ├── OwnershipTransferDocUpload.tsx
│   │   │   │   ├── PUCCenterCertificatePage.tsx
│   │   │   │   ├── PUCCenterMergeApproval.tsx
│   │   │   │   ├── PUCCenterRenewalStatus.tsx
│   │   │   │   ├── PucCenterListPage.tsx
│   │   │   │   ├── PucCenterMerge.tsx
│   │   │   │   ├── PucCenterRegisterPage.tsx
│   │   │   │   ├── TransferOfOwnership.tsx
│   │   │   │   ├── WorkPlaceChange.tsx
│   │   │   │   ├── WorkPlaceChangeStatusCheck.tsx
│   │   │   │   └── WorkPlaceChangeUploadDoc.tsx
│   │   │   ├── Payment
│   │   │   │   ├── DownloadFineRecieptPage.tsx
│   │   │   │   ├── OnlinePuccPaymentPage.tsx
│   │   │   │   ├── OnlineVehiclePaymentPage.tsx
│   │   │   │   └── PaymentPage.tsx
│   │   │   ├── RTO
│   │   │   │   ├── ApproveRenewalRequest.tsx
│   │   │   │   ├── BlockPUCUser.tsx
│   │   │   │   ├── CancelPUCCCenter.tsx
│   │   │   │   ├── CenterMobileConfigurationApproval.tsx
│   │   │   │   ├── GSTApproval.tsx
│   │   │   │   ├── GSTDtlsEntry.tsx
│   │   │   │   ├── VahanDataCorrectionApproval.tsx
│   │   │   │   └── VahanDataCorrectionPage.tsx
│   │   │   ├── Reports
│   │   │   │   ├── Admin
│   │   │   │   │   ├── AETSReportPUCAdmin.tsx
│   │   │   │   │   ├── CanceledPUCCenterReportAdmin.tsx
│   │   │   │   │   ├── EPollutionReportAdmin.tsx
│   │   │   │   │   ├── FeeCollectionReportAdmin.tsx
│   │   │   │   │   ├── FeeCollectionReportSummaryAdmin.tsx
│   │   │   │   │   ├── IssuedPUCCertificateAdmin.tsx
│   │   │   │   │   ├── MachineAMCReportAdmin.tsx
│   │   │   │   │   ├── MonthlyPUCCCenterApplicationFeeStatusReportAdmin.tsx
│   │   │   │   │   ├── PUCCCenterApplicationPendencyReportAdmin.tsx
│   │   │   │   │   ├── PUCCCenterApplicationStatusReportAdmin.tsx
│   │   │   │   │   ├── PollutionCenterMonthlyReportAdmin.tsx
│   │   │   │   │   ├── PrintPUCCenterCertificateAdmin.tsx
│   │   │   │   │   ├── PucCenterDetailReportPageAdmin.tsx
│   │   │   │   │   ├── PucCenterFeeCollectionSummaryReportAdmin.tsx
│   │   │   │   │   ├── PucCenterRenewalReportAdmin.tsx
│   │   │   │   │   ├── PuccDetailsCodeAdmin.tsx
│   │   │   │   │   ├── PuccHistoryAdmin.tsx
│   │   │   │   │   ├── PuccSummaryReportClassBasedAdmin.tsx
│   │   │   │   │   ├── RegisteredPUCCCentersAdmin.tsx
│   │   │   │   │   ├── RegisteredPUCCUsersAdmin.tsx
│   │   │   │   │   ├── SiteVerificationReportAdmin.tsx
│   │   │   │   │   ├── SuspendedPucCenterReportAdmin.tsx
│   │   │   │   │   ├── ValidExpirePUCReportAdmin.tsx
│   │   │   │   │   └── ZonalReportAdmin.tsx
│   │   │   │   ├── Cashier
│   │   │   │   │   ├── EPollutionReportCashier.tsx
│   │   │   │   │   ├── IssuedPUCCertificateCashier.tsx
│   │   │   │   │   ├── MachineAMCReportCashier.tsx
│   │   │   │   │   ├── MonthlyPUCCCenterApplicationFeeStatusReportCashier.tsx
│   │   │   │   │   ├── PUCCCenterApplicationStatusReportCashier.tsx
│   │   │   │   │   ├── PollutionCenterMonthlyReportCashier.tsx
│   │   │   │   │   ├── PuccCenterApplicationPendencyReportCashier.tsx
│   │   │   │   │   ├── RegisteredPUCCCentersCashier.tsx
│   │   │   │   │   ├── RegisteredPUCCUsersCashier.tsx
│   │   │   │   │   ├── SiteVerificationReportCashier.tsx
│   │   │   │   │   └── ZonalReportCashier.tsx
│   │   │   │   ├── PCBVerifier
│   │   │   │   │   ├── EPollutionReportPCB.tsx
│   │   │   │   │   ├── IssuedPUCCertificatePCB.tsx
│   │   │   │   │   ├── MachineAMCReportPCB.tsx
│   │   │   │   │   ├── MonthlyPUCCCenterApplicationFeeStatusReportPCB.tsx
│   │   │   │   │   ├── PUCCCenterApplicationStatusReportPCB.tsx
│   │   │   │   │   ├── PollutionCenterMonthlyReportPCB.tsx
│   │   │   │   │   ├── PuccCenterApplicationPendencyReportPCB.tsx
│   │   │   │   │   ├── RegisteredPUCCCentersPCB.tsx
│   │   │   │   │   ├── RegisteredPUCCUsersPCB.tsx
│   │   │   │   │   ├── SiteVerificationReportPCB.tsx
│   │   │   │   │   └── ZonalReportPCB.tsx
│   │   │   │   ├── PCB_User
│   │   │   │   │   ├── AETSDetailsReport.tsx
│   │   │   │   │   ├── CertificateFeeReport.tsx
│   │   │   │   │   ├── CertificateIssuedGovtFeesReport.tsx
│   │   │   │   │   ├── DownloadInspectionReport.tsx
│   │   │   │   │   ├── HqConsolidatedReport.tsx
│   │   │   │   │   ├── PucCenterApplicationReport.tsx
│   │   │   │   │   ├── PucCentreCertificateIssueDetailsReport.tsx
│   │   │   │   │   ├── PucCentreSummaryReport.tsx
│   │   │   │   │   ├── PucRevenueReport.tsx
│   │   │   │   │   ├── PuccDarpanReport.tsx
│   │   │   │   │   ├── RechargeReport.tsx
│   │   │   │   │   └── VahanDarpanReport.tsx
│   │   │   │   ├── PUCuser
│   │   │   │   │   ├── DailyAccountStatementReportPUCuser.tsx
│   │   │   │   │   ├── EPollutionReportPUCuser.tsx
│   │   │   │   │   ├── FeeCollectionReportPUCuser.tsx
│   │   │   │   │   ├── IssuedPUCCertificatePUCuser.tsx
│   │   │   │   │   ├── MachineAMCReportPUCuser.tsx
│   │   │   │   │   ├── PollutionCenterMonthlyReportPUCuser.tsx
│   │   │   │   │   ├── PucCenterDetailReportPagePUCuser.tsx
│   │   │   │   │   ├── PuccDetailsCodePUCuser.tsx
│   │   │   │   │   ├── PuccHistoryPagePUCuser.tsx
│   │   │   │   │   ├── ReprintPUCCertificatePUCuser.tsx
│   │   │   │   │   └── ZonalReportPUCuser.tsx
│   │   │   │   ├── PortalAdmin
│   │   │   │   │   ├── AuditTrail.tsx
│   │   │   │   │   ├── IssuedPUCCCertificates.tsx
│   │   │   │   │   ├── RegisteredPUCCUser.tsx
│   │   │   │   │   ├── RegisteredPucCenter.tsx
│   │   │   │   │   └── SiteVerificationReport.tsx
│   │   │   │   ├── SiteVerifier
│   │   │   │   │   ├── EPollutionReportSiteVerifier.tsx
│   │   │   │   │   ├── IssuedPUCCertificateSiteVerifier.tsx
│   │   │   │   │   ├── MachineAMCReportSiteVerifier.tsx
│   │   │   │   │   ├── MonthlyPUCCCenterApplicationFeeStatusReportSiteVerifier.tsx
│   │   │   │   │   ├── PUCCCenterApplicationStatusReportSiteVerifier.tsx
│   │   │   │   │   ├── PollutionCenterMonthlyReportSiteVerifier.tsx
│   │   │   │   │   ├── PuccCenterApplicationPendencyReportSiteVerifier.tsx
│   │   │   │   │   ├── RegisteredPUCCCentersSiteVerifier.tsx
│   │   │   │   │   ├── RegisteredPUCCUsersSiteVerifier.tsx
│   │   │   │   │   ├── SiteVerificationReportSiteVerifier.tsx
│   │   │   │   │   └── ZonalReportSiteVerifier.tsx
│   │   │   │   └── PuccSummaryClassBased.tsx
│   │   │   ├── common
│   │   │   │   ├── ApplicationSlipPage.tsx
│   │   │   │   ├── ApplicationTrackerMainPage.tsx
│   │   │   │   ├── ApplicationTrackerPage.tsx
│   │   │   │   ├── ContactPage.tsx
│   │   │   │   ├── GSTRequestPage.tsx
│   │   │   │   ├── StatusPage.tsx
│   │   │   │   └── TransferOfOwnershipApproval.tsx
│   │   │   └── user
│   │   │       ├── DocumentUploadPage.tsx
│   │   │       ├── EditPUCCenterValidity.tsx
│   │   │       └── EditPUCUser.tsx
│   │   ├── menus
│   │   │   ├── Admin
│   │   │   │   ├── ApproveUserMenu.tsx
│   │   │   │   └── DocumentVerificationMenu.tsx
│   │   │   ├── Cashier
│   │   │   │   └── FeesCollectMenu.tsx
│   │   │   ├── PCB_User
│   │   │   │   └── CertificateIssueExemptedVehicle.tsx
│   │   │   ├── SuperAdmin
│   │   │   │   ├── CreateUserPage.tsx
│   │   │   │   └── InsertNotificationPage.tsx
│   │   │   ├── pcb-user
│   │   │   │   ├── CreateManufacturerPage.tsx
│   │   │   │   ├── CreateModelPage.tsx
│   │   │   │   ├── CreateUserPage.tsx
│   │   │   │   ├── EditManufacturerModelPage.tsx
│   │   │   │   ├── EditManufacturerPage.tsx
│   │   │   │   ├── EditTypeApprovalPage.tsx
│   │   │   │   ├── InsertTypeApprovalPage.tsx
│   │   │   │   └── ManufacturerApiConfigPage.tsx
│   │   │   ├── pcb-verifier
│   │   │   │   └── PcbVerificationStatus.tsx
│   │   │   ├── puc-user
│   │   │   │   ├── ChangeUserPasswordPage.tsx
│   │   │   │   ├── EditUserPage.tsx
│   │   │   │   ├── PucIssueMainMenu.tsx
│   │   │   │   └── PucIssueMenu.tsx
│   │   │   └── site-verifier
│   │   │       └── SiteInspectionMenu.tsx
│   │   ├── site-verifier
│   │   │   ├── CancelPUCCCenter.tsx
│   │   │   └── MachineModificationApproval.tsx
│   │   └── HomePage.tsx
│   ├── routes
│   ├── services
│   │   ├── chat
│   │   │   └── ChatService.ts
│   │   ├── common
│   │   │   └── LocationService.ts
│   │   ├── landing
│   │   │   ├── ApplicationTrackerService.ts
│   │   │   ├── LoginService.ts
│   │   │   ├── RegisterPucService.ts
│   │   │   └── UploadDocumentService.ts
│   │   └── menu
│   │       ├── Common
│   │       │   ├── ApplicationSlipService.ts
│   │       │   ├── GSTRequestPageService.ts
│   │       │   ├── PucCertificateHomepageService.ts
│   │       │   └── TransferOfOwnershipApprovalService.ts
│   │       ├── Download
│   │       │   ├── DownloadAttachmentService.ts
│   │       │   └── DownloadCertificateService.ts
│   │       ├── Machine
│   │       │   ├── ApproveMachineAMCByPCB.ts
│   │       │   ├── ApproveMachineAMCByRTOServices.ts
│   │       │   ├── ApproveNewMachineService.ts
│   │       │   ├── AraiEquipmentService.ts
│   │       │   ├── CalibrationApproveService.ts
│   │       │   ├── MachineAMCUpdateRequestService.ts
│   │       │   ├── MachineAmcOEMService.ts
│   │       │   ├── MachineCalibrationApprovePCBService.ts
│   │       │   ├── MachineCalibrationOEMService.ts
│   │       │   ├── MachineCalibrationService.ts
│   │       │   ├── MachineDetailsAddService.ts
│   │       │   ├── MachineDetailsEditPendingService.ts
│   │       │   ├── MachineDetailsEditService.ts
│   │       │   └── MachineModificationApprovalService.ts
│   │       ├── Manufacturer
│   │       │   ├── ApproveManufacturerModelDtlsService.ts
│   │       │   ├── CreateManufacturedModelService.ts
│   │       │   ├── EditManufacturerModelDtlsService.ts
│   │       │   ├── EditManufacturerSerialDtlsService.ts
│   │       │   ├── ManufacturerApiConfigurationModelWiseService.ts
│   │       │   └── ManufacturerApiConfigurationService.ts
│   │       ├── Notification
│   │       │   └── NotificationService.ts
│   │       ├── PUCC_center
│   │       │   ├── ApproveWorkPlaceChangeService.ts
│   │       │   ├── DownloadWorkPlaceChangeService.ts
│   │       │   ├── IssuePUCCertificate.ts
│   │       │   ├── IssuePucService.ts
│   │       │   ├── IssueVehicleCertificate.ts
│   │       │   ├── MergePucCentreApprovalService.ts
│   │       │   ├── OwnershipTransferDocUploadService.ts
│   │       │   ├── OwnershipTransferStatusDownload.ts
│   │       │   ├── PUCCenterRenewalStatusService.ts
│   │       │   ├── PayPucService.ts
│   │       │   ├── PucCenterList.ts
│   │       │   ├── PucCenterMergeService.ts
│   │       │   ├── TransferOfOwnershipService.ts
│   │       │   ├── WorkPlaceChangeService.ts
│   │       │   ├── WorkPlaceChangeStatusDownload.ts
│   │       │   └── WorkPlaceChangeUploadDocService.ts
│   │       ├── Payments
│   │       │   ├── DownloadFineRecieptPageService.ts
│   │       │   ├── OnlinePuccPaymentService.ts
│   │       │   ├── OnlinePuccVehicleOwnerPaymentService.ts
│   │       │   └── UpdatingPendingPayments.ts
│   │       ├── PcbUser
│   │       │   ├── CreateUserPageService.ts
│   │       │   ├── EditManufacturerModelService.ts
│   │       │   ├── EditManufacturerService.ts
│   │       │   └── EditTypeApprovalService.ts
│   │       ├── RTO
│   │       │   ├── ApprovalServices.ts
│   │       │   ├── ApproveRenewalRequestService.ts
│   │       │   ├── BlockPUCUserService.ts
│   │       │   ├── CancelPUCCCenterService.ts
│   │       │   ├── CancelPucCenterService.ts
│   │       │   ├── CenterMobileConfigurationApprovalService.ts
│   │       │   ├── CommonService.ts
│   │       │   ├── DocVerInnerMenu.ts
│   │       │   ├── DocumentVerificationService.ts
│   │       │   ├── GSTApprovalService.ts
│   │       │   ├── GSTDtlsEntryService.ts
│   │       │   ├── PcbVerificationServices.ts
│   │       │   ├── SiteInspectionService.ts
│   │       │   ├── VahanDataCorrectionApprovalService.ts
│   │       │   ├── VahanDataCorrectionService.ts
│   │       │   └── VerifyDocumentServiceApproval.ts
│   │       ├── Reports
│   │       │   ├── AETSDetailsReportService.ts
│   │       │   ├── AETSReportAdminService.ts
│   │       │   ├── AETSReportPUCAdminService.ts
│   │       │   ├── AuditTrailService.ts
│   │       │   ├── CanceledPUCCenterReportAdminService.ts
│   │       │   ├── CertificateFeeReportService.ts
│   │       │   ├── CertificateIssueExemptedVehicleService.ts
│   │       │   ├── CertificateIssuedGovtFeesReportService.ts
│   │       │   ├── DailyAccountStatementReportService.ts
│   │       │   ├── DownloadInspectionReportService.ts
│   │       │   ├── EPollutionReportAdminService.ts
│   │       │   ├── EPollutionReportCashierService.ts
│   │       │   ├── EPollutionReportPCBService.ts
│   │       │   ├── EPollutionReportPUCuserService.ts
│   │       │   ├── EPollutionReportSiteVerifierService.ts
│   │       │   ├── FeeCollectionReportAdminService.ts
│   │       │   ├── FeeCollectionReportPUCuserService.ts
│   │       │   ├── FeeCollectionReportSummaryAdminService.ts
│   │       │   ├── HqConsolidatedReportService.ts
│   │       │   ├── IssuedPUCCCertificates.ts
│   │       │   ├── IssuedPUCCertificateAdminService.ts
│   │       │   ├── IssuedPUCCertificateCashierService.ts
│   │       │   ├── IssuedPUCCertificatePCBService.ts
│   │       │   ├── IssuedPUCCertificatePUCuserService.ts
│   │       │   ├── IssuedPUCCertificateSiteVerifierService.ts
│   │       │   ├── MachineAMCReportAdminService.ts
│   │       │   ├── MachineAMCReportCashierService.ts
│   │       │   ├── MachineAMCReportPCBService.ts
│   │       │   ├── MachineAMCReportPUCuserService.ts
│   │       │   ├── MachineAMCReportService.ts
│   │       │   ├── MachineAMCReportSiteVerifierService.ts
│   │       │   ├── MonthlyPUCCCenterApplicationFeeStatusReportAdminService.ts
│   │       │   ├── MonthlyPUCCCenterApplicationFeeStatusReportCashierService.ts
│   │       │   ├── MonthlyPUCCCenterApplicationFeeStatusReportPCBService.ts
│   │       │   ├── MonthlyPUCCCenterApplicationFeeStatusReportSiteVerifierService.ts
│   │       │   ├── PUCCCenterApplicationPendencyReportAdminService.ts
│   │       │   ├── PUCCCenterApplicationStatusReportAdminService.ts
│   │       │   ├── PUCCCenterApplicationStatusReportCashierService.ts
│   │       │   ├── PUCCCenterApplicationStatusReportPCBService.ts
│   │       │   ├── PUCCCenterApplicationStatusReportSiteVerifierService.ts
│   │       │   ├── PollutionCenterMonthlyReportAdminService.ts
│   │       │   ├── PollutionCenterMonthlyReportCashierService.ts
│   │       │   ├── PollutionCenterMonthlyReportPCBService.ts
│   │       │   ├── PollutionCenterMonthlyReportPUCuserService.ts
│   │       │   ├── PollutionCenterMonthlyReportSiteVerifierService.ts
│   │       │   ├── PrintPUCCenterCertificateAdminService.ts
│   │       │   ├── PucCenterApplicationReportService.ts
│   │       │   ├── PucCenterDetailReportPageAdminService.ts
│   │       │   ├── PucCenterDetailReportPagePUCuserService.ts
│   │       │   ├── PucCenterFeeCollectionSummaryReportAdminService.ts
│   │       │   ├── PucCenterRenewalReportAdminService.ts
│   │       │   ├── PucCentreCertificateIssueDetailsReportService.ts
│   │       │   ├── PucCentreSummaryReportService.ts
│   │       │   ├── PucDetailsCodeService.ts
│   │       │   ├── PucDetailsCodeServiceAdmin.ts
│   │       │   ├── PucRevenueReportService.ts
│   │       │   ├── PuccCenterApplicationPendencyReportCashierService.ts
│   │       │   ├── PuccCenterApplicationPendencyReportPCBService.ts
│   │       │   ├── PuccCenterApplicationPendencyReportSiteVerifierService.ts
│   │       │   ├── PuccDarpanReportService.ts
│   │       │   ├── PuccHistoryAdminService.ts
│   │       │   ├── PuccHistoryPagePUCuserService.ts
│   │       │   ├── PuccHistoryPageService.ts
│   │       │   ├── PuccSummaryClassBasedService.ts
│   │       │   ├── PuccSummaryReportClassBasedAdminService.ts
│   │       │   ├── RechargeReportService.ts
│   │       │   ├── RegisteredPUCCCentersAdminService.ts
│   │       │   ├── RegisteredPUCCCentersCashierService.ts
│   │       │   ├── RegisteredPUCCCentersPCBService.ts
│   │       │   ├── RegisteredPUCCCentersSiteVerifierService.ts
│   │       │   ├── RegisteredPUCCUsersAdminService.ts
│   │       │   ├── RegisteredPUCCUsersCashierService.ts
│   │       │   ├── RegisteredPUCCUsersPCBService.ts
│   │       │   ├── RegisteredPUCCUsersSiteVerifierService.ts
│   │       │   ├── ReprintPUCCertificateService.ts
│   │       │   ├── SiteVerificationReportAdminService.ts
│   │       │   ├── SiteVerificationReportCashierService.ts
│   │       │   ├── SiteVerificationReportPCBService.ts
│   │       │   ├── SiteVerificationReportSiteVerifierService.ts
│   │       │   ├── SuspendedPucCenterReportAdminService.ts
│   │       │   ├── VahanDarpanReportService.ts
│   │       │   ├── ValidExpirePUCReportAdminService.ts
│   │       │   ├── ZonalReportAdminService.ts
│   │       │   ├── ZonalReportCashierService.ts
│   │       │   ├── ZonalReportPCBService.ts
│   │       │   ├── ZonalReportPUCuserService.ts
│   │       │   └── ZonalReportSiteVerifierService.ts
│   │       ├── User
│   │       │   ├── ChangePasswordService.ts
│   │       │   ├── EditPUCCenterValidityService.ts
│   │       │   ├── EditPUCCenterValidityService.tsx
│   │       │   ├── EditPUCUserService.ts
│   │       │   └── EditUserDetailsService.ts
│   │       └── site-verifier
│   │           ├── CancelPucCenterService.ts
│   │           └── MachineModificationApprovalService.ts
│   ├── store
│   ├── styles
│   │   └── global.css
│   ├── types
│   │   └── chart.types.ts
│   ├── utils
│   ├── App.css
│   ├── App.tsx
│   ├── Main.tsx
│   ├── custom.d.ts
│   └── index.css
├── test
│   ├── old_pucc_pages_done
│   │   ├── AETSDetailsReport.xhtml
│   │   ├── AETSPUCRevenueDetailsReport.xhtml
│   │   ├── ARAIApprovedEquipment.xhtml
│   │   ├── AddMachineDetails.xhtml
│   │   ├── ApplicationSlip.xhtml
│   │   ├── ApplicationStatusCheck.xhtml
│   │   ├── ApplicationStatusReport.xhtml
│   │   ├── ApproveManufacturerModelDtls.xhtml
│   │   ├── ApproveNewMachine.xhtml
│   │   ├── ApprovePUCCRenewRequest.xhtml
│   │   ├── ApproveWorkPlaceChange.xhtml
│   │   ├── AuditTrail.xhtml
│   │   ├── BlockPUCCUserByRto.xhtml
│   │   ├── CertificateFeeReport.xhtml
│   │   ├── CertificateIssueExemptedVehicle.xhtml
│   │   ├── CertificateIssuedGovtFeesReport.xhtml
│   │   ├── ContactUs.xhtml
│   │   ├── CreateManufacturedModel.xhtml
│   │   ├── CreateManufacturer.xhtml
│   │   ├── CreateModel.xhtml
│   │   ├── CreateNotification.xhtml
│   │   ├── CreateUser.xhtml
│   │   ├── DailyAccountStatementRpt.xhtml
│   │   ├── DisplayPuccUsers.xhtml
│   │   ├── DownloadFeesReceipts.xhtml
│   │   ├── DownloadInspectionReport.xhtml
│   │   ├── DownloadWorkplaceChangeApplication.xhtml
│   │   ├── EditMachineDetails.xhtml
│   │   ├── EditMachineDetailsRequest.xhtml
│   │   ├── EditManufacturer.xhtml
│   │   ├── EditManufacturerModel.xhtml
│   │   ├── EditManufacturerModelDtls.xhtml
│   │   ├── EditManufacturerSerialDtls.xhtml
│   │   ├── EditPuccCenterValidity.xhtml
│   │   ├── EditPuccUser.xhtml
│   │   ├── EditUser.xhtml
│   │   ├── EpollutionReport.xhtml
│   │   ├── GSTEntry.xhtml
│   │   ├── GSTEntryByRto.xhtml
│   │   ├── GstApproval.xhtml
│   │   ├── HistoryCertificateIssueDtls.xhtml
│   │   ├── InsertTypeApprovalDetails.xhtml
│   │   ├── IssueOfPUCCMobileDataCentreReset.xhtml
│   │   ├── MachineAMC.xhtml
│   │   ├── MachineAMCApprovePCB.xhtml
│   │   ├── MachineAMCApproveRTO.xhtml
│   │   ├── MachineAmcOEM.xhtml
│   │   ├── MachineCalibration.xhtml
│   │   ├── MachineCalibrationApprovePCB.xhtml
│   │   ├── MachineCalibrationApproveRTO.xhtml
│   │   ├── MachineCalibrationDtlsRpt.xhtml
│   │   ├── MachineCalibrationOEM.xhtml
│   │   ├── MachineDtlsApprove.xhtml
│   │   ├── ManufacturerApiConfiguration.xhtml
│   │   ├── ManufacturerApiConfigurationModelWise.xhtml
│   │   ├── MonthlyPuccAppStatusReport.xhtml
│   │   ├── Notifications.xhtml
│   │   ├── OnlineFineSelection.xhtml
│   │   ├── OnlinePayment.xhtml
│   │   ├── PUCCSummaryReportClassBased.xhtml
│   │   ├── PUCCenterList.xhtml
│   │   ├── PaymentRediection.xhtml
│   │   ├── PolutionCheckedVehicleReport.xhtml
│   │   ├── PrintPuccDtls.xhtml
│   │   ├── PucCenterApplicationReport.xhtml
│   │   ├── PucCenterCertificateDetails.xhtml
│   │   ├── PucCenterFeesCollection.xhtml
│   │   ├── PucCenterFeesCollectionSummary.xhtml
│   │   ├── PucCenterMearge.xhtml
│   │   ├── PucCenterMergeApproval.xhtml
│   │   ├── PucCenterReport.xhtml
│   │   ├── PucCentreCertificateIssueDetailsReport.xhtml
│   │   ├── PucCentreDtlsCentreCodeBased.xhtml
│   │   ├── PucCentreSummaryReport.xhtml
│   │   ├── PucCertificate.xhtml
│   │   ├── PucRevenueReport.xhtml
│   │   ├── PuccUser.xhtml
│   │   ├── RechargeReport.xhtml
│   │   ├── RegisterUser.xhtml
│   │   ├── RegisteredPucCentres.xhtml
│   │   ├── RenewalPendencyReport.xhtml
│   │   ├── SiteVerificationReport.xhtml
│   │   ├── TransferOfOwnership.xhtml
│   │   ├── TransferOfOwnershipApproval.xhtml
│   │   ├── TransferOfOwnershipStatus.xhtml
│   │   ├── TransferOfOwnershipUploadDocuments.xhtml
│   │   ├── UploadDocuments.xhtml
│   │   ├── VahanDataCorrectionApproval.xhtml
│   │   ├── VahanDataCorrectionRequest.xhtml
│   │   ├── VerifyDocument.xhtml
│   │   ├── WorkPlaceChangeStatus.xhtml
│   │   ├── WorkPlaceChangeUploadDocuments.xhtml
│   │   ├── ZoneWiseMonthlyReport.xhtml
│   │   ├── adminPage.xhtml
│   │   ├── cancelPuccCenter.xhtml
│   │   ├── cancelledpuccentresReport.xhtml
│   │   ├── changePassword.xhtml
│   │   ├── hqConsolidatedReport.xhtml
│   │   ├── login.xhtml
│   │   ├── pucCenterCertificate.xhtml
│   │   ├── pucCenterCertificateByRTO.xhtml
│   │   ├── pucCentreStatusSummaryReport.xhtml
│   │   ├── pucRenewalStatus.xhtml
│   │   ├── puccDarpanReport.xhtml
│   │   ├── superAdminPage.xhtml
│   │   ├── suspendedpuccentresReport.xhtml
│   │   ├── vahandarpanreport.xhtml
│   │   ├── validExpirePuccReport.xhtml
│   │   └── workPlaceChange.xhtml
│   ├── old_pucc_pages_pending
│   │   ├── certificate
│   │   ├── machine
│   │   ├── manufacturer
│   │   ├── notification
│   │   │   └── EditNotificationDetails.xhtml
│   │   ├── other
│   │   │   ├── AapleRequestportal.xhtml
│   │   │   ├── DisplayPuccUsersRTOCodeWise.xhtml
│   │   │   ├── DisposeApplication.xhtml
│   │   │   ├── DownloadCertificateFeesReceipts.xhtml
│   │   │   ├── FlashMessage.xhtml
│   │   │   ├── GSTEntryByCentre.xhtml
│   │   │   ├── HQDistrictCategory.xhtml
│   │   │   ├── HQRevenueCategory.xhtml
│   │   │   ├── IpListInsert.xhtml
│   │   │   ├── IpListInsertRto.xhtml
│   │   │   ├── IssueOfPuccDetails.xhtml
│   │   │   ├── IssueOfPuccDetailsMobileData.xhtml
│   │   │   ├── MailSMSendTest.xhtml
│   │   │   ├── Media.xhtml
│   │   │   ├── OfficeConfiguration.xhtml
│   │   │   ├── PucDuration.xhtml
│   │   │   ├── PucExemption.xhtml
│   │   │   ├── ReceiptDetails.xhtml
│   │   │   ├── RegisterUser.bak.xhtml
│   │   │   ├── RegisterUserModified.xhtml
│   │   │   ├── RegistrationVehicleDetails.xhtml
│   │   │   ├── RtoWiseSummary.xhtml
│   │   │   ├── SendMessage.xhtml
│   │   │   ├── ServerLogReader.xhtml
│   │   │   ├── SiteVerification.xhtml
│   │   │   ├── StateConfigAuditLog.xhtml
│   │   │   ├── StateConfiguration.xhtml
│   │   │   ├── SurrenderPucCentreUploadDocuments.xhtml
│   │   │   ├── UnAuthorizedAccess.xhtml
│   │   │   ├── VahanWsData.xhtml
│   │   │   ├── downloadDuplicateCert.xhtml
│   │   │   ├── error.xhtml
│   │   │   ├── forgotUserId.xhtml
│   │   │   ├── pucPublic.xhtml
│   │   │   ├── pucPublicNew.xhtml
│   │   │   ├── renewPucCenter.xhtml
│   │   │   ├── resetPassword.xhtml
│   │   │   └── surrenderPucCenter.xhtml
│   │   ├── payment
│   │   │   ├── FeesCollect.xhtml
│   │   │   ├── FeesCollectionDailyCashbookDtls.xhtml
│   │   │   ├── FineCollectionReport.xhtml
│   │   │   ├── OnlineFinePayment.xhtml
│   │   │   ├── OnlinePaymentSelection.xhtml
│   │   │   ├── PaymentReceiptDtls.xhtml
│   │   │   ├── PaymentReceiptDtlsCertificateFees.xhtml
│   │   │   ├── PaymentReceiptFineDtls.xhtml
│   │   │   ├── PaymentReceiptFineDtlsNew.xhtml
│   │   │   ├── PaymentVerificationReceiptDtls.xhtml
│   │   │   ├── PucPaymentReceiptDetails.xhtml
│   │   │   └── RenewalApplicationReceipt.xhtml
│   │   ├── reports
│   │   ├── user
│   │   │   ├── IssueOfPUCCMobileDataCentreConfiguration.xhtml
│   │   │   ├── IssueOfPuccRegister.xhtml
│   │   │   └── login_old.xhtml
│   │   └── user_management
│   │       ├── ApprovePUCCUser.xhtml
│   │       ├── ApproveSerialDtls.xhtml
│   │       ├── ApproveSurrenderPucCenter.xhtml
│   │       ├── CenterUploadDocuments.xhtml
│   │       ├── CertificateFeesApproval.xhtml
│   │       ├── CertificateFeesRequest.xhtml
│   │       ├── ComplainInbox.xhtml
│   │       ├── ComplainRequest.xhtml
│   │       ├── CreateSerialNo.xhtml
│   │       ├── CreateTypeApprovalAgency.xhtml
│   │       ├── EditOperatorDetails.xhtml
│   │       ├── EditTypeApprovalDetails.xhtml
│   │       ├── EditUserLatLong.xhtml
│   │       ├── InsertTypeApprovalDetails.xhtml
│   │       ├── MobileAppUpload.xhtml
│   │       ├── MobileNumberApproval.xhtml
│   │       ├── OperatorApproval.xhtml
│   │       ├── PCBVerificationReport.xhtml
│   │       ├── PgiResponseReturn.xhtml
│   │       ├── PolutionCheckedVehicleReportDistrictWise.xhtml
│   │       ├── PucApplicationReceipt.xhtml
│   │       ├── PucCentreSurrenderStatus.xhtml
│   │       ├── PucCertificateDetails.xhtml
│   │       ├── approveCancelPucc.xhtml
│   │       ├── canclCrtificateFeeRqust.xhtml
│   │       ├── downloadRenewalApplication.xhtml
│   │       ├── polutionDataUpload.xhtml
│   │       ├── puc.xhtml
│   │       ├── pucCertificateApproval.xhtml
│   │       ├── pucCertificateNew.xhtml
│   │       ├── pucCertificateNewHin.xhtml
│   │       └── pucCertificateRequest.xhtml
│   └── contextfile.xml
├── .gitignore
├── README.md
├── analyze.json
├── eslint.config.js
├── index.html
├── mapping.json
├── package-lock.json
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

### Entry Point & Bootstrap

The application bootstraps through the following chain:

1. **`index.html`** — Minimal HTML shell with `<div id="root">` and a module script tag pointing to `/src/Main.tsx`
2. **`src/Main.tsx`** — Calls `createRoot(document.getElementById("root")!)` to mount the React tree inside `<StrictMode>`. Imports Bootstrap CSS (`bootstrap/dist/css/bootstrap.min.css`) and JS bundle (`bootstrap/dist/js/bootstrap.bundle.min.js`) globally, plus `index.css`
3. **`src/App.tsx`** — Renders `<AppRoutes />` — the master router component
4. **`src/app/routes/AppRoutes.tsx`** — Wraps everything in `<BrowserRouter>` with ~200 `<Route>` definitions

### Routing Architecture

The routing system is defined in `src/app/routes/AppRoutes.tsx` (397 lines, ~180 imports). It follows this structure:

```
<BrowserRouter>
  <Routes>
    <Route element={<PublicLayout />}>
      
      {/* ~15 public routes (no auth required) */}
      <Route path="/" element={<HomePage />} />
      <Route path="/register-puc-center" ... />
      ...

      {/* Role-guarded route groups */}
      <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
        {/* ~45 admin routes */}
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["CASHIER"]} />}>
        {/* ~15 cashier routes */}
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["PCB_VERIFIER"]} />}>
        {/* ~16 PCB verifier routes */}
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["SITE_VERIFIER"]} />}>
        {/* ~17 site verifier routes */}
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["PUC_CENTER_USER"]} />}>
        {/* ~35 PUC center user routes */}
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["PORTAL_ADMIN"]} />}>
        {/* ~6 portal admin routes */}
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["PCB_USER"]} />}>
        {/* ~35 PCB user routes */}
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["SUPER_ADMIN"]} />}>
        {/* ~3 super admin routes */}
      </Route>

    </Route>
  </Routes>
</BrowserRouter>
```

### Authentication & Authorization

**`src/app/routes/ProtectedRoutes.tsx`**

A guard component that wraps protected route groups:

- **Token Check**: Reads `sessionStorage.getItem("token")` — redirects to `/` via `<Navigate>` if missing
- **Role Check**: Reads `sessionStorage.getItem("userType")` — compares against the `allowedRoles` prop array; redirects to `/` if the role is not in the allowed list
- **Pass-Through**: Renders `<Outlet />` if both checks pass, allowing child routes to render

**Session Storage Keys Used:**

| Key | Description |
|-----|-------------|
| `token` | JWT authentication token |
| `username` | Logged-in user's display name |
| `userType` | User role string (e.g., `"ADMIN"`, `"CASHIER"`) |
| `loginStatus` | Boolean string (`"true"`) indicating login state |
| `user` | Full user object as JSON string |
| `pucCenterCode` | PUC Center code (only for `PUC_CENTER_USER` role) |

### Layout System

**`src/layouts/PublicLayout.tsx`**

All routes are wrapped in this layout which provides the consistent page structure:

```
<>
  <HeaderTop />           {/* Government branding bar */}
  <div className="pucc-sticky-header">
    <HeaderMain />        {/* Main header with logo and login */}
    <Navbar />            {/* Public navigation bar (or PuccMenuBar for logged-in users) */}
  </div>
  <main>
    <Outlet />            {/* Page content renders here */}
  </main>
  <Footer />              {/* Footer with credits */}
</>
```

### API Layer

**`src/api/api.ts`** — Central Axios Instance

```typescript
const api = axios.create({
  baseURL: "http://10.173.17.106:9090/api/v1",
});

// Request interceptor: injects JWT Bearer token from sessionStorage
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

**`src/api/base.ts`** — Base URL Constant

```typescript
export const BASE_URL = "http://10.173.17.106:9090/api/v1";
```

The API layer provides two ways to make requests:
1. **`api` (Axios instance)** — Used by authenticated services; automatically attaches the JWT token
2. **`BASE_URL` + raw `axios`** — Used by public services (registration, document upload) that don't require authentication

---

## User Roles

The system supports **8 user roles**, each with a dedicated dashboard and role-specific navigation menu:

| Role | Key | Dashboard Route | Description |
|------|-----|-----------------|-------------|
| **Admin (RTO)** | `ADMIN` | `/admin-dashboard` | Regional Transport Office administrator — approves users, verifies documents, manages centers, GST, machines |
| **Cashier** | `CASHIER` | `/cashier-dashboard` | Handles fee collection and payment processing |
| **PCB Verifier** | `PCB_VERIFIER` | `/pcb-verifier-dashboard` | Pollution Control Board verifier — PCB verification, machine AMC approval |
| **Site Verifier** | `SITE_VERIFIER` | `/site-verifier-dashboard` | On-site inspection officer — site verification, center cancellation, machine modification |
| **PUC Center User** | `PUC_CENTER_USER` | `/pucc-dashboard` | PUC Center operator — issues certificates, manages machines, handles transfers |
| **Portal Admin** | `PORTAL_ADMIN` | `/portal-admin-dashboard` | System-level admin — audit trails, cross-role reports |
| **PCB User** | `PCB_USER` | `/pcb-user-dashboard` | Pollution Control Board administrator — user/manufacturer/model management, machine calibration |
| **Super Admin** | `SUPER_ADMIN` | `/super-admin-dashboard` | Highest-level admin — creates users, manages notifications |

---

## Pages — Complete Reference

### Public Pages

These pages are accessible **without authentication**:

| Route | Page Component | File | Description |
|-------|---------------|------|-------------|
| `/` | `HomePage` | `pages/HomePage.tsx` | Landing page with hero carousel, statistics cards, dashboard charts (D3 maps + Recharts), important links, chatbot, social drawer |
| `/register-puc-center` | `PucCenterRegisterPage` | `pages/landingPages/PUCC Center/PucCenterRegisterPage.tsx` | Multi-field registration form for new PUC centers (state, RTO, center name, mobile, email, address, machine type, etc.) |
| `/upload-docs` | `DocumentUploadPage` | `pages/landingPages/user/DocumentUploadPage.tsx` | Document upload form using `multipart/form-data` — applicants upload required documents against their application ID |
| `/puc-center-list` | `PucCenterListPage` | `pages/landingPages/PUCC Center/PucCenterListPage.tsx` | Searchable list of registered PUC centers |
| `/application-tracker` | `ApplicationTrackerMainPage` | `pages/landingPages/common/ApplicationTrackerMainPage.tsx` | Entry page for the application tracking system |
| `/view-application-status` | `ApplicationTrackerPage` | `pages/landingPages/common/ApplicationTrackerPage.tsx` | Displays detailed application status by application number |
| `/application-slip` | `ApplicationSlipPage` | `pages/landingPages/common/ApplicationSlipPage.tsx` | View/print application slip |
| `/puc-certificate` | `PUCCertificateHomePage` | `pages/landingPages/Download/PUCCertificateHomePage.tsx` | PUC certificate search/lookup home |
| `/download-puc-certificate` | `DownloadPUCCertificatePage` | `pages/landingPages/Download/DownloadPUCCertificatePage.tsx` | Download PUC certificate as PDF |
| `/online-pucc-payment` | `OnlinePuccPaymentPage` | `pages/landingPages/Payment/OnlinePuccPaymentPage.tsx` | Online payment gateway for PUCC registration fees |
| `/online-vehicle-payment` | `OnlineVehiclePaymentPage` | `pages/landingPages/Payment/OnlineVehiclePaymentPage.tsx` | Online payment for vehicle-related fees |
| `/fine-reciepts` | `DownloadFineRecieptPage` | `pages/landingPages/Payment/DownloadFineRecieptPage.tsx` | Download fine receipt documents |
| `/arai-equipment` | `AraiEquipmentPage` | `pages/landingPages/Machine/AraiEquipmentPage.tsx` | ARAI (Automotive Research Association of India) approved equipment listing |
| `/contactus` | `ContactPage` | `pages/landingPages/common/ContactPage.tsx` | Contact information page |
| `/notification-forms` | `NotificationPage` | `pages/landingPages/Notification/NotificationPage.tsx` | View system notifications and forms |

---

### Admin Dashboard & Pages

**Dashboard**: `pages/dashboard/AdminDashboard.tsx` — Displays `PuccMenuBar` (role=`ADMIN`) + `DashboardCharts`

| Route | Page | Description |
|-------|------|-------------|
| `/admin-dashboard/approve-users` | `ApproveUserMenu` | Approve/reject pending PUC center user registrations |
| `/admin-dashboard/verify-document` | `DocumentVerificationMenu` | Review and verify uploaded documents |
| `/admin-dashboard/cancel-puc-user` | `CancelPUCCUser` | Cancel a registered PUC center |
| `/admin-dashboard/approve-renewal-request` | `ApproveRenewalRequest` | Approve PUC center renewal applications |
| `/admin-dashboard/block-puc-user` | `BlockPUCUser` | Block/suspend a PUC user |
| `/admin-dashboard/gst-approval` | `GSTApproval` | Approve GST registration requests |
| `/admin-dashboard/gst-dtls-rto` | `GSTDtlsEntry` | Enter GST details by RTO |
| `/admin-dashboard/vahan-data-correction-approval` | `VahanDataCorrectionApproval` | Approve Vahan database corrections |
| `/admin-dashboard/machine-callibration-approval` | `MachineCalibrationPending` | Approve machine calibration requests |
| `/admin-dashboard/machine-amc-approval` | `ApproveMachineAMCByRTO` | Approve machine AMC by RTO |
| `/admin-dashboard/machine-modification-approval` | `MachineModificationApproval` | Approve machine modification requests |
| `/admin-dashboard/center-mobile-configuration` | `CenterMobileConfigurationApproval` | Approve mobile configuration for centers |
| `/admin-dashboard/edit-puc-user` | `EditPUCUser` | Edit PUC user details |
| `/admin-dashboard/edit-puc-center-validity` | `EditPUCCenterValidity` | Modify PUC center validity period |
| `/admin-dashboard/merge-puc-approval` | `PUCCenterMergeApproval` | Approve PUC center merge requests |
| `/admin-dashboard/puc-renewal-status` | `PUCCenterRenewalStatus` | View PUC center renewal statuses |
| `/admin-dashboard/transfer-of-ownership-approval` | `TransferOfOwnershipApproval` | Approve ownership transfer requests |
| `/admin-dashboard/work-place-change-approval` | `ApproveWorkChange` | Approve workplace change applications |
| `/admin-dashboard/approve-new-machine` | `ApproveNewMachine` | Approve new machine registrations |

**Admin Reports** (22 reports):

| Route | Page | Report Type |
|-------|------|-------------|
| `/admin-dashboard/pucc-history` | `PuccHistoryAdmin` | PUCC issuance history |
| `/admin-dashboard/puc-center-dtls-code-based` | `PuccDetailsCodeAdmin` | Center details by code |
| `/admin-dashboard/puc-certificates-issued` | `IssuePUCCertificateAdmin` | Issued PUC certificates |
| `/admin-dashboard/puc-center-dtl-report` | `PUCCenterDetailedReportPageAdmin` | Center detailed report |
| `/admin-dashboard/puc-summary-report-class-based` | `PuccSummaryClassBasedAdmin` | Class-based summary |
| `/admin-dashboard/puc-center-fee-collection-report` | `FeeCollectionReportAdmin` | Fee collection report |
| `/admin-dashboard/puc-center-fee-collection-summary` | `FeeCollectionReportSummaryAdmin` | Fee collection summary |
| `/admin-dashboard/e-pollution-report` | `EPollutionReportAdmin` | E-Pollution report |
| `/admin-dashboard/zonal-monthly-report` | `ZonalReportAdmin` | Zonal monthly report |
| `/admin-dashboard/callibration-dtls-report` | `MachineAMCReportAdmin` | Machine AMC/Calibration details |
| `/admin-dashboard/registered-puc-users` | `RegisterPUCCUserAdmin` | Registered PUC users list |
| `/admin-dashboard/registered-pucc-center-reports` | `RegisteredPUCCCentersAdmin` | Registered PUCC centers |
| `/admin-dashboard/print-puc-center-certificate` | `PrintPUCCenterCertificateAdmin` | Print center certificates |
| `/admin-dashboard/daily-account-statement-rpt` | `DailyAccountStatementReport` | Daily account statement |
| `/admin-dashboard/site-verification-report` | `SiteVerificationReportAdmin` | Site verification report |
| `/admin-dashboard/puc-center-renewal` | `PucCenterRenewalStatusReportAdmin` | Center renewal status |
| `/admin-dashboard/aets-puc-revenue-dtls-report` | `AETSReportPUCAdmin` | AETS PUC revenue details |
| `/admin-dashboard/valid-expired-pucc-report` | `ValidExpirePUCReportAdmin` | Valid/expired PUCC report |
| `/admin-dashboard/application-status-report` | `PUCCCenterAplicationStatusReport` | Application status report |
| `/admin-dashboard/application-pendency-report` | `PUCCCenterAplicationPendencyReport` | Application pendency report |
| `/admin-dashboard/monthly-pucc-app-fee-status-report` | `MonthlyPUCCAppFeeStatusReport` | Monthly app fee status |
| `/admin-dashboard/pollution-center-performance-report` | `PollutionCenterSummaryReport` | Pollution center performance |
| `/admin-dashboard/suspended-pucc-center-report` | `SuspendedPucCenterReport` | Suspended centers |
| `/admin-dashboard/cancelled-pucc-center-report` | `CanceledPucCenterReport` | Cancelled centers |

---

### Cashier Dashboard & Pages

**Dashboard**: `pages/dashboard/CashierDashboard.tsx` — Displays `PuccMenuBar` (role=`CASHIER`) + `DashboardCharts`

| Route | Page | Description |
|-------|------|-------------|
| `/cashier-dashboard/fees-collect` | `FeeCollectMenu` | Fee collection interface |
| `/cashier-dashboard/puc-certificates-issued` | `IssuePUCCertificateCashier` | View issued certificates |
| `/cashier-dashboard/callibration-dtls-report` | `MachineAMCReportCashier` | Machine calibration report |
| `/cashier-dashboard/e-pollution-report` | `EPollutionReportCashier` | E-Pollution report |
| `/cashier-dashboard/zonal-monthly-report` | `ZonalReportCashier` | Zonal monthly report |
| `/cashier-dashboard/registered-puc-users` | `RegisterPUCCUserCashier` | Registered users |
| `/cashier-dashboard/registered-pucc-center-reports` | `RegisteredPUCCCentersCashier` | Registered centers |
| `/cashier-dashboard/site-verification-report` | `SiteVerificationReportCashier` | Site verification report |
| `/cashier-dashboard/application-status-report` | `PUCCCenterAplicationStatusReportCashier` | Application status |
| `/cashier-dashboard/application-pendency-report` | `PUCCCenterAplicationPendencyReportCashier` | Application pendency |
| `/cashier-dashboard/monthly-pucc-app-fee-status-report` | `MonthlyPUCCAppFeeStatusReportCashier` | Monthly fee status |
| `/cashier-dashboard/pollution-center-performance-report` | `PollutionCenterSummaryReportCashier` | Performance report |

---

### PCB Verifier Dashboard & Pages

**Dashboard**: `pages/dashboard/PcbVerifierDashboard.tsx` — Displays `PuccMenuBar` (role=`PCB_VERIFIER`) + `DashboardCharts`

| Route | Page | Description |
|-------|------|-------------|
| `/pcb-verifier-dashboard/pcb-verification-status` | `PcbVerificationStatus` | PCB verification workflow |
| `/pcb-verifier-dashboard/approve-machine-amc-pcb` | `ApproveMachineAMCByPCB` | Approve machine AMC by PCB |
| `/pcb-verifier-dashboard/puc-certificates-issued` | `IssuePUCCertificatePCB` | Issued certificates |
| `/pcb-verifier-dashboard/callibration-dtls-report` | `MachineAMCReportPCB` | Calibration report |
| `/pcb-verifier-dashboard/e-pollution-report` | `EPollutionReportPCB` | E-Pollution report |
| `/pcb-verifier-dashboard/zonal-monthly-report` | `ZonalReportPCB` | Zonal report |
| `/pcb-verifier-dashboard/registered-puc-users` | `RegisterPUCCUserPCB` | Registered users |
| `/pcb-verifier-dashboard/registered-pucc-center-reports` | `RegisteredPUCCCentersPCB` | Registered centers |
| `/pcb-verifier-dashboard/site-verification-report` | `SiteVerificationReportPCB` | Site verification |
| `/pcb-verifier-dashboard/application-status-report` | `PUCCCenterAplicationStatusReportPCB` | Application status |
| `/pcb-verifier-dashboard/application-pendency-report` | `PUCCCenterAplicationPendencyReportPCB` | Application pendency |
| `/pcb-verifier-dashboard/monthly-pucc-app-fee-status-report` | `MonthlyPUCCAppFeeStatusReportPCB` | Monthly fee status |
| `/pcb-verifier-dashboard/pollution-center-performance-report` | `PollutionCenterSummaryReportPCB` | Performance report |

---

### Site Verifier Dashboard & Pages

**Dashboard**: `pages/dashboard/SiteVerifierDashboard.tsx` — Displays `PuccMenuBar` (role=`SITE_VERIFIER`) + `DashboardCharts`

| Route | Page | Description |
|-------|------|-------------|
| `/site-verifier-dashboard/site-inspection` | `SiteInspectionMenu` | Conduct site inspections |
| `/site-verifier-dashboard/cancel-pucc-center` | `CancelPUCCCenter` | Cancel a PUCC center (with approval workflow) |
| `/site-verifier-dashboard/machine-modification-approval` | `MachineModificationApprovalSV` | Approve machine modifications |
| `/site-verifier-dashboard/puc-certificates-issued` | `IssuePUCCertificateSiteVerifier` | Issued certificates |
| `/site-verifier-dashboard/callibration-dtls-report` | `MachineAMCReportSiteVerifier` | Calibration report |
| `/site-verifier-dashboard/e-pollution-report` | `EPollutionReportSiteVerifier` | E-Pollution report |
| `/site-verifier-dashboard/zonal-monthly-report` | `ZonalReportSiteVerifier` | Zonal report |
| `/site-verifier-dashboard/registered-puc-users` | `RegisterPUCCUserSiteVerifier` | Registered users |
| `/site-verifier-dashboard/registered-pucc-center-reports` | `RegisteredPUCCCentersSiteVerifier` | Registered centers |
| `/site-verifier-dashboard/site-verification-report` | `SiteVerificationReportSiteVerifier` | Site verification |
| `/site-verifier-dashboard/application-status-report` | `PUCCCenterAplicationStatusReportSiteVerifier` | Application status |
| `/site-verifier-dashboard/application-pendency-report` | `PUCCCenterAplicationPendencyReportSiteVerifier` | Application pendency |
| `/site-verifier-dashboard/monthly-pucc-app-fee-status-report` | `MonthlyPUCCAppFeeStatusReportSiteVerifier` | Monthly fee status |
| `/site-verifier-dashboard/pollution-center-performance-report` | `PollutionCenterSummaryReportSiteVerifier` | Performance report |

---

### PUC Center User Dashboard & Pages

**Dashboard**: `pages/dashboard/PuccDashboard.tsx` — Most feature-rich dashboard; displays `PuccMenuBar` (role=`PUC_CENTER_USER`) + `DashboardCharts`

**Certificate & Center Operations:**

| Route | Page | Description |
|-------|------|-------------|
| `/pucc-dashboard/issue-puc` | `IssuePuc` | Issue a PUC certificate (search) |
| `/pucc-dashboard/issue-puc-main` | `IssuePucMain` | Main PUC issuance form |
| `/pucc-dashboard/edit-user` | `EditUserPage` | Edit personal details |
| `/pucc-dashboard/change-password` | `ChangeUserPasswordPage` | Change user password |
| `/pucc-dashboard/view-certificate` | `PucCenterCertificatePage` | View center certificate |
| `/pucc-dashboard/gst-request` | `GSTRequestPage` | Submit GST registration request |
| `/pucc-dashboard/vahan-data-correction` | `VahanDataCorrectionPage` | Request Vahan data corrections |
| `/pucc-dashboard/centre-mobile-configuration` | `CenterMobileConfigPage` | Configure mobile settings |
| `/pucc-dashboard/puc-center-merge` | `PucCenterMerge` | Request center merge |
| `/pucc-dashboard/machine-amc-update-request` | `MachineAMCUpdateRequest` | Request machine AMC update |

**Machine Management:**

| Route | Page | Description |
|-------|------|-------------|
| `pucc-dashboard/machine-details-add` | `MachineDetailsAdd` | Add new machine details |
| `pucc-dashboard/machine-details-edit-pending` | `MachineDetailsEditPending` | View pending machine edits |
| `pucc-dashboard/machine-details-edit` | `MachineDetailsEdit` | Edit machine details |

**Transfer of Ownership:**

| Route | Page | Description |
|-------|------|-------------|
| `pucc-dashboard/transfer-of-ownership` | `TransferOfOwnership` | Initiate ownership transfer |
| `pucc-dashboard/transfer-of-ownership-upload` | `OwnershipTransferDocUpload` | Upload transfer documents |
| `pucc-dashboard/transfer-of-ownership-status` | `OwnershipTransferStatusCheck` | Check transfer status |

**Work Place Change:**

| Route | Page | Description |
|-------|------|-------------|
| `pucc-dashboard/work-place-change-application` | `WorkPlaceChange` | Submit workplace change application |
| `pucc-dashboard/download-work-place-change-application` | `DownloadWorkPlaceChangeApp` | Download workplace change form |
| `pucc-dashboard/work-place-change-document-upload` | `WorkPlaceChangeUploadDoc` | Upload supporting documents |
| `pucc-dashboard/work-place-change-status-check` | `WorkPlaceChangeStatusCheck` | Check change status |

**Reports (11 reports):**

| Route | Page |
|-------|------|
| `/pucc-dashboard/pucc-history` | `PuccHistoryPage` |
| `/pucc-dashboard/pucc-details-code` | `PuccDetailsCode` |
| `/pucc-dashboard/reprint-puc-certificate` | `ReprintPUCCertificate` |
| `pucc-dashboard/issued-certificate` | `IssuedPUCCertificate` |
| `pucc-dashboard/center-detail-report` | `PUCCenterDetailedReportPage` |
| `pucc-dashboard/class-based-summary` | `PuccSummaryClassBased` |
| `pucc-dashboard/fee-collection-report` | `FeeCollectionReport` |
| `pucc-dashboard/amc-report` | `MachineAMCReport` |
| `pucc-dashboard/e-pollution-report` | `EPollutionReport` |
| `pucc-dashboard/pollution-center-performance-report` | `PollutionCenterSummaryReport` |
| `pucc-dashboard/zonal-report` | `ZonalReport` |

---

### Portal Admin Dashboard & Pages

**Dashboard**: `pages/dashboard/PortalAdminDashboard.tsx` — Displays `PuccMenuBar` (role=`PORTAL_ADMIN`) + `DashboardCharts`

| Route | Page | Description |
|-------|------|-------------|
| `/portal-admin-dashboard/pucc-certificates-issued` | `IssuedPUCCCertificates` | View all issued certificates |
| `/portal-admin-dashboard/registered-pucc-user` | `RegisterPUCCUser` | View registered users |
| `/portal-admin-dashboard/register-pucc-center-reports` | `RegisteredPUCCCenter` | View registered centers |
| `/portal-admin-dashboard/site-verification-report` | `SiteVerificationReport` | Site verification report |
| `/portal-admin-dashboard/audit-trail` | `AuditTrail` | System audit trail |

---

### PCB User Dashboard & Pages

**Dashboard**: `pages/dashboard/PcbUserDashboard.tsx` — Displays `PuccMenuBar` (role=`PCB_USER`) + `DashboardCharts`

**Admin Activity:**

| Route | Page | Description |
|-------|------|-------------|
| `/pcb-user-dashboard/create-user` | `CreateUserPage` | Create new system users |
| `/pcb-user-dashboard/create-manufacturer` | `CreateManufacturerPage` | Register new machine manufacturer |
| `/pcb-user-dashboard/edit-manufacturer` | `EditManufacturerPage` | Edit manufacturer details |
| `/pcb-user-dashboard/create-model` | `CreateModelPage` | Create new machine model |
| `/pcb-user-dashboard/edit-manufacturer-model` | `EditManufacturerModelPage` | Edit manufacturer model details |
| `/pcb-user-dashboard/insert-type-approval` | `InsertTypeApprovalPage` | Insert type approval data |
| `/pcb-user-dashboard/edit-type-approval` | `EditTypeApprovalPage` | Edit type approval data |
| `/pcb-user-dashboard/manufacturer-api-config` | `ManufacturerApiConfigPage` | Configure manufacturer API |
| `/pcb-user-dashboard/certificate-issue-exempted` | `CertificateIssueExemptedVehicle` | Issue certificate for exempted vehicles |

**Machine Management:**

| Route | Page | Description |
|-------|------|-------------|
| `/pcb-user-dashboard/machine/amc-oem` | `MachineAmcOEM` | Machine AMC by OEM |
| `/pcb-user-dashboard/machine/calibration` | `MachineCalibration` | Machine calibration |
| `/pcb-user-dashboard/machine/calibration-oem` | `MachineCalibrationOEM` | Calibration by OEM |
| `/pcb-user-dashboard/machine/calibration-approve-pcb` | `MachineCalibrationApprovePCB` | Approve calibration (PCB) |

**Manufacturer Management:**

| Route | Page | Description |
|-------|------|-------------|
| `/pcb-user-dashboard/manufacturer/approve-model` | `ApproveManufacturerModelDtls` | Approve manufacturer models |
| `/pcb-user-dashboard/manufacturer/create-model` | `CreateManufacturedModel` | Create manufactured model |
| `/pcb-user-dashboard/manufacturer/edit-model` | `EditManufacturerModelDtls` | Edit manufacturer model |
| `/pcb-user-dashboard/manufacturer/edit-serial` | `EditManufacturerSerialDtls` | Edit serial details |
| `/pcb-user-dashboard/manufacturer/api-config` | `ManufacturerApiConfiguration` | API configuration |
| `/pcb-user-dashboard/manufacturer/api-config-model` | `ManufacturerApiConfigurationModelWise` | Model-wise API config |

**Reports (13 reports):**

| Route | Page |
|-------|------|
| `/pcb-user-dashboard/certificate-fee-report` | `CertificateFeeReport` |
| `/pcb-user-dashboard/certificate-issued-govt-fees-report` | `CertificateIssuedGovtFeesReport` |
| `/pcb-user-dashboard/download-inspection-report` | `DownloadInspectionReport` |
| `/pcb-user-dashboard/puc-center-application-report` | `PucCenterApplicationReport` |
| `/pcb-user-dashboard/puc-centre-certificate-issue-details-report` | `PucCentreCertificateIssueDetailsReport` |
| `/pcb-user-dashboard/puc-centre-summary-report` | `PucCentreSummaryReport` |
| `/pcb-user-dashboard/puc-revenue-report` | `PucRevenueReport` |
| `/pcb-user-dashboard/recharge-report` | `RechargeReport` |
| `/pcb-user-dashboard/hq-consolidated-report` | `HqConsolidatedReport` |
| `/pcb-user-dashboard/pucc-darpan-report` | `PuccDarpanReport` |
| `/pcb-user-dashboard/vahan-darpan-report` | `VahanDarpanReport` |
| `/pcb-user-dashboard/aets-details-report` | `AETSDetailsReport` |

---

### Super Admin Dashboard & Pages

**Dashboard**: `pages/dashboard/SuperAdminDashboard.tsx` — Displays `PuccMenuBar` (role=`SUPER_ADMIN`) + `DashboardCharts`

| Route | Page | Description |
|-------|------|-------------|
| `/super-admin-dashboard/create-user` | `CreateUserPageSA` | Create system users (all roles) |
| `/super-admin-dashboard/insert-notification` | `InsertNotification` | Create and publish system notifications |

---

## Components — Complete Reference

### Common Components

Located in `src/components/common/`:

| Component | File | Size | Description |
|-----------|------|------|-------------|
| **ChatBot** | `ChatBot.tsx` | 7.7 KB | AI chatbot widget — floating bubble UI, preset FAQ questions ("What is PUC", "How to register a PUC Center"), expandable chat window, auto-scroll, message history. Uses `ChatService` for answers |
| **Footer** | `Footer.tsx` | 953 B | Page footer — government credits, copyright information |
| **HeaderMain** | `HeaderMain.tsx` | 1.8 KB | Main header bar — PUCC logo, title text, login button that triggers Bootstrap modal |
| **HeaderTop** | `HeaderTop.tsx` | 3.1 KB | Top government branding bar — Indian flag colors, government portal links, language selector, accessibility options |
| **HeroCarousel** | `HeroCarousel.tsx` | 3.3 KB | Bootstrap carousel on the home page — promotional slides about PUCC services with government imagery and video |
| **ImportantLinks** | `ImportantLinks.tsx` | 2.2 KB | Grid of government links — MoRTH, Digital India, e-Challan, Vahan, Sarathi, IndiaGov.in, NIC, IRDA etc. with official logos |
| **LoginModal** | `LoginModel.tsx` | 7.2 KB | Bootstrap modal for authentication — role selection dropdown (8 roles), form submission, session storage management, role-based navigation via `useNavigate()`, uses `react-dom/createPortal` to render in `document.body` |
| **Navbar** | `Navbar.tsx` | 13.2 KB | Public navigation bar — renders navigation links for unauthenticated users (Online Services dropdown, PUC Center submenu, Download, Contact Us). Switches to `PuccMenuBar` when user is logged in. Uses Bootstrap collapse for mobile |
| **Pagination** | `Pagination.tsx` | 1.4 KB | Reusable pagination component — page numbers, prev/next buttons, current page highlighting |
| **PuccMenuBar** | `PuccMenuBar.tsx` | 53.8 KB | **The largest component** — role-based mega navigation menu (960 lines). Renders completely different navigation for each of the 8 user roles. Features: hover dropdowns with `setTimeout` debounce, fixed positioning via `getBoundingClientRect()`, click-outside/scroll-close handlers, React refs for all dropdown buttons. Provides links to reports, mobile app download (`.apk`), user manual (PDF), help section |
| **PuccStatisticsCards** | `PuccStatisticsCards.tsx` | 1.4 KB | Statistics cards displayed on the homepage — animated counters showing key metrics (total centers, certificates issued, active machines, etc.) |
| **SocialDrawer** | `SocialDrawer.tsx` | 3.0 KB | Fixed-position side drawer with social media links — Twitter/X, Facebook, YouTube, Instagram with hover slide-out animation |
| **UserDetailTable** | `UserDetailTable.tsx` | 637 B | Generic table component for displaying user details in key-value format |

### Chart Components

Located in `src/components/charts/`:

| Component | File | Description |
|-----------|------|-------------|
| **BarChartComponent** | `BarChartComponent.tsx` | Recharts bar chart — accepts `title` and `data` props, renders `ResponsiveContainer > BarChart > CartesianGrid + XAxis + YAxis + Tooltip + Bar`. Used for vehicle type distribution, payment mode breakdown, emission standards |
| **PieChartComponent** | `PieChartComponent.tsx` | Recharts pie chart — accepts `title` and `data` props, renders `ResponsiveContainer > PieChart > Pie > Cell` with color palette. Used for vehicle category distribution |

### Dashboard Components

Located in `src/components/dashboard/`:

| Component | File | Size | Description |
|-----------|------|------|-------------|
| **DashboardCharts** | `DashboardCharts.tsx` | 8.3 KB | Central analytics dashboard — state selector dropdown (36 states/UTs + India), imports all 37 map components, renders 4-panel grid: interactive D3 map + 2 bar charts + 1 pie chart. Uses `generateMockData()` to create state-specific data based on a hash function. `MapComponents` dictionary maps state keys to map components |

### Map Components

Located in `src/components/maps/`:

**37 map components** — one for India and one for each of the 36 states and union territories. All state maps follow an identical pattern using D3.js:

| Component | File | GeoJSON Source |
|-----------|------|----------------|
| **IndiaMap** | `IndiaMap.tsx` (6.1 KB) | `in.json` — Interactive clickable map with `onStateClick` callback. Uses `d3.geoMercator()` projection, renders SVG paths with hover tooltips showing state names and district-level data. Centers on India coordinates |
| **AndamanMap** | `AndamanMap.tsx` | `Andaman.json` |
| **AndhraPradeshMap** | `AndhraPradeshMap.tsx` | `AndhraPradesh.json` |
| **ArunachalMap** | `ArunachalMap.tsx` | `Arunachal.json` |
| **AssamMap** | `AssamMap.tsx` | `Assam.json` |
| **BiharMap** | `BiharMap.tsx` | `Bihar.json` |
| **ChandigarhMap** | `ChandigarhMap.tsx` | `Chandigarh.json` |
| **ChhattisgarhMap** | `ChhattisgarhMap.tsx` | `Chhattisgarh.json` |
| **DadraMap** | `DadraMap.tsx` | `Dadra.json` |
| **DamanMap** | `DamanMap.tsx` | `Daman.json` |
| **DelhiMap** | `DelhiMap.tsx` | `Delhi.json` |
| **GoaMap** | `GoaMap.tsx` | `Goa.json` |
| **GujratMap** | `GujratMap.tsx` | `Gujrat.json` |
| **HaryanaMap** | `HaryanaMap.tsx` | `Haryana.json` |
| **HimanchalMap** | `HimanchalMap.tsx` | `Himanchal.json` |
| **JammuAndKashmirMap** | `JammuAndKashmirMap.tsx` | `JammuAndKashmir.json` |
| **JharkhandMap** | `JharkhandMap.tsx` | `Jharkhand.json` |
| **KarnatakaMap** | `KarnatakaMap.tsx` | `Karnataka.json` |
| **KeralaMap** | `KeralaMap.tsx` | `Kerala.json` |
| **LakshadweepMap** | `LakshadweepMap.tsx` | `Lakshadweep.json` |
| **MadhyaPradeshMap** | `MadhyaPradeshMap.tsx` | `MadhyaPradesh.json` |
| **MaharashtraMap** | `MaharashtraMap.tsx` | `Maharashtra.json` |
| **ManipurMap** | `ManipurMap.tsx` | `Manipur.json` |
| **MeghalayaMap** | `MeghalayaMap.tsx` | `Meghalaya.json` |
| **MizoramMap** | `MizoramMap.tsx` | `Mizoram.json` |
| **NagalandMap** | `NagalandMap.tsx` | `Nagaland.json` |
| **OrissaMap** | `OrissaMap.tsx` | `Orissa.json` |
| **PuducherryMap** | `PuducherryMap.tsx` | `Puducherry.json` |
| **PunjabMap** | `PunjabMap.tsx` | `Punjab.json` |
| **RajasthanMap** | `RajasthanMap.tsx` | `Rajasthan.json` |
| **SikkimMap** | `SikkimMap.tsx` | `Sikkim.json` |
| **TamilNaduMap** | `TamilNaduMap.tsx` | `TamilNadu.json` |
| **TelanganaMap** | `TelanganaMap.tsx` | `Telangana.json` |
| **TripuraMap** | `TripuraMap.tsx` | `Tripura.json` |
| **UttarPradeshMap** | `UttarPradeshMap.tsx` | `UttarPradesh.json` |
| **UttarakhandMap** | `UttarakhandMap.tsx` | `Uttarakhand.json` |
| **WestBengalMap** | `WestBengalMap.tsx` | `WestBengal.json` |

**D3.js Pattern Used in Each State Map:**
- Uses `useRef` and `useEffect` to manage the SVG element
- Loads GeoJSON data from the `assets/geoJSONs/` directory
- Creates `d3.geoMercator()` projection centered on the state coordinates
- Renders district-level boundaries as SVG `<path>` elements
- Applies hover effects (color change + tooltip) via D3 event listeners
- Imports `D3Styles.css` for styling

---

## Services — Complete Reference

### Chat Service

**`src/services/chat/ChatService.ts`**

| Export | Type | Description |
|--------|------|-------------|
| `ChatMessage` | Interface | `{ sender: "bot" \| "user"; text: string }` |
| `PresetQuestion` | Interface | `{ id: string; question: string }` |
| `presetQuestions` | Array | Two preset FAQs: "What is PUC" and "How to register a PUC Center" |
| `getAnswerForQuestion(question)` | Function | Returns hardcoded answers for preset questions via `switch` statement; returns a default "I don't have an answer" for unknown questions |

### Common Services

**`src/services/common/LocationService.ts`**

| Export | Type | Description |
|--------|------|-------------|
| `getStates()` | Async Function | Returns a static array of all 33 Indian states and union territories |

### Landing Services

Located in `src/services/landing/`:

**`LoginService.ts`** (109 lines)

| Export | Type | Description |
|--------|------|-------------|
| `LoginRequest` | Interface | `{ role: string }` |
| `LoginResponse` | Interface | `{ token: string; userResponse: { pucCenterCode, id, username, role }; message?: string }` |
| `loginUser(loginData)` | Async Function | **Mock login** — simulates authentication with 500ms delay. Contains hardcoded mock users for all 8 roles, each with a unique token and user response. Returns role-appropriate response |

**`RegisterPucService.ts`** (44 lines)

| Export | Type | Description |
|--------|------|-------------|
| `RegisterPucPayload` | Interface | `{ sateCode, rtoCode, centerName, mobileNo, emailId, authorisedPersonName, machineType, address1, address2, password, pincode, username, registrationAmount }` |
| `postPucCenterCreate(data)` | Async Function | POSTs to `/puc-center/registration` using raw `axios` + `BASE_URL`. Content-Type: `application/json` |

**`ApplicationTrackerService.ts`** (13 lines)

| Export | Type | Description |
|--------|------|-------------|
| `getApplicationDetails(applicationNumber)` | Async Function | GETs from `/puc-center/center-status/{applicationNumber}` using the authenticated `api` instance |

**`UploadDocumentService.ts`** (16 lines)

| Export | Type | Description |
|--------|------|-------------|
| `uploadDocuments(centerID, formData)` | Async Function | POSTs to `/puc-center/documents-upload/{centerID}` using raw `axios`. Content-Type: `multipart/form-data` |

### Menu Services

Located in `src/services/menu/` — organized into 12 domain-specific subdirectories:

| Directory | Domain | Key Service Files |
|-----------|--------|-------------------|
| `Common/` | Shared utilities | Common helper services used across multiple roles |
| `Download/` | Certificate downloads | PUC certificate download services |
| `Machine/` | Machine management | Machine CRUD, AMC, calibration, modification services |
| `Manufacturer/` | Manufacturer management | Manufacturer/model/serial CRUD, API config services |
| `Notification/` | Notifications | Notification CRUD services |
| `PUCC_center/` | PUC Center operations | Center registration, merge, transfer, workplace change services |
| `Payments/` | Payment processing | Fee collection, online payment, receipt services |
| `PcbUser/` | PCB User administration | User creation, manufacturer management, type approval services |
| `RTO/` | RTO operations | Cancellation, renewal, GST, Vahan correction, blocking services |
| `Reports/` | Reporting | 30+ report generation services |
| `User/` | User management | User profile editing, password change services |
| `site-verifier/` | Site verification | Site inspection, center cancellation, machine modification services |

---

## Type Definitions & Interfaces

### Custom Declarations (`src/custom.d.ts`)

```typescript
declare module '*.apk' {
  const src: string;
  export default src;
}
```

Enables importing `.apk` files as ES modules — the file path is returned as a string, used for the Android app download link.

### Chart Types (`src/types/chart.types.ts`)

Reserved file for chart-related type definitions (currently empty).

### Login Interfaces (`src/interfaces/landing/loginInterfaces/`)

Contains TypeScript interfaces for the login flow.

### Auth Feature Types (`src/features/auth/types/`)

Contains authentication-related type definitions organized within the feature module.

---

## Stylesheets — Complete Reference

### Global Stylesheets

| File | Location | Description |
|------|----------|-------------|
| `index.css` | `src/index.css` | Root CSS reset — `html, body, #root` full width/height, `overflow-x: hidden`, Arial/Helvetica font, `#f5f7fa` background, universal `box-sizing: border-box` |
| `global.css` | `src/styles/global.css` | Universal reset (`margin: 0, padding: 0`), body background, image max-width, anchor text-decoration removal |

### Component Stylesheets

Located in `src/assets/styles/`:

| File | Size | Description |
|------|------|-------------|
| `ChatBot.css` | 2.9 KB | Chatbot widget styles — floating bubble, chat window, message bubbles, scroll container, preset question buttons |
| `D3Styles.css` | 845 B | D3.js map styles — SVG path fills, stroke colors, hover effects, tooltip positioning |
| `Pagination.css` | 395 B | Pagination button styles — active state, hover effects, page number layout |
| `SocialDrawer.css` | 1.4 KB | Social media drawer — fixed positioning, slide-out animation, icon sizing, hover effects |
| `button.css` | 322 B | Custom button styles — government-themed colors, hover/active states |
| `card.css` | 2.4 KB | Statistics card styles — gradient backgrounds, shadows, responsive sizing, counter animations |
| `carousel.css` | 1.4 KB | Hero carousel styles — slide transitions, caption positioning, responsive images |
| `chart.css` | 2.9 KB | Chart container styles — card wrappers, title formatting, responsive chart sizing |
| `dashboardmenu.css` | 1.9 KB | Dashboard menu bar styles — background gradients, link colors, active indicators |
| `footer.css` | 587 B | Footer layout — background color, text alignment, padding, government branding |
| `header-main.css` | 2.3 KB | Main header styles — logo sizing, title typography, login button, sticky behavior |
| `header-top.css` | 2.2 KB | Top header bar — Indian flag tricolor stripe, government links, small text, language toggle |
| `important-links.css` | 1.8 KB | Important links grid — image sizing, hover lift effects, grid layout, responsive columns |
| `login.css` | 2.4 KB | Login modal styles — form inputs, role selector, submit/reset buttons, modal overlay, government color scheme |
| `navbar.css` | 8.6 KB | **Largest stylesheet** — public navbar and `PuccMenuBar` styles. Dropdown menus, `.modern-dropdown` class, hover transitions, scrollable overflow, mobile hamburger, menu item spacing, active states, nested dropdown positioning |
| `upload-doc.css` | 1.7 KB | Document upload form — file input styling, drag-and-drop zones, progress indicators |

---

## Static Assets

### Images

Located in `src/assets/images/`:

| File | Description |
|------|-------------|
| `ashok.png` | Ashoka Chakra / Government of India emblem |
| `pucc_logo.png` | PUCC portal logo |
| `morth_logo.png` | Ministry of Road Transport & Highways logo |
| `digital_india.png` | Digital India initiative logo (small) |
| `digital_india1.png` | Digital India initiative logo (large) |
| `indiaGovIn_logo.png` | india.gov.in portal logo |
| `nic-logo.png` | National Informatics Centre logo |
| `e_challan.png` | e-Challan service logo |
| `sarathi-logo-WB.png` | Sarathi (driving license) service logo |
| `vahan-logo-WB.png` | Vahan (vehicle registration) service logo |
| `irda.jpg` | IRDA (Insurance Regulatory) logo |
| `Sanchar_Banne.jpg` | Telecommunications banner |

Additional: `hero.png` in assets root — hero section background image.

### GeoJSON Map Data

Located in `src/assets/geoJSONs/` — **37 GeoJSON files** containing district-level geographic boundary data for all Indian states and union territories. These are consumed by the D3.js map components.

| File | Size | Region |
|------|------|--------|
| `in.json` | 3.0 MB | India (all states) |
| `Gujrat.json` | 4.3 MB | Gujarat (largest) |
| `WestBengal.json` | 3.1 MB | West Bengal |
| `Maharashtra.json` | 2.3 MB | Maharashtra |
| `TamilNadu.json` | 2.1 MB | Tamil Nadu |
| `Andaman.json` | 1.9 MB | Andaman & Nicobar |
| `MadhyaPradesh.json` | 1.7 MB | Madhya Pradesh |
| `AndhraPradesh.json` | 1.6 MB | Andhra Pradesh |
| `UttarPradesh.json` | 1.6 MB | Uttar Pradesh |
| `Orissa.json` | 1.4 MB | Odisha |
| `Kerala.json` | 1.3 MB | Kerala |
| `Rajasthan.json` | 980 KB | Rajasthan |
| `Karnataka.json` | 904 KB | Karnataka |
| `Bihar.json` | 872 KB | Bihar |
| ... | ... | (22 more state files) |
| `Chandigarh.json` | 2.5 KB | Chandigarh (smallest) |

**Total GeoJSON data: ~30 MB**

### Videos

| File | Size | Description |
|------|------|-------------|
| `PuccVideoNoSound_gwr_video_mvp.mp4` | 2.9 MB | Promotional video for the hero carousel (no audio) |

### Documents

| File | Size | Description |
|------|------|-------------|
| `PUC-UserManual.pdf` | 3.8 MB | Complete user manual for PUC center operations — linked in the PuccMenuBar Help section |
| `dummy.pdf` | 142 KB | Placeholder/dummy PDF for testing |

### Application Binary

| File | Size | Description |
|------|------|-------------|
| `puc-center-app.apk` | 62.4 MB | Android mobile application for PUC center operations — downloadable directly from the menu bar for all logged-in roles |

---

## Configuration Files

### `vite.config.ts`

```typescript
export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.apk'],  // Treat .apk files as static assets
});
```

### `tsconfig.app.json`

Key settings:
- **Target**: ES2023
- **Module**: ESNext with bundler resolution
- **JSX**: react-jsx (automatic runtime)
- **noEmit**: true (Vite handles the build)
- **erasableSyntaxOnly**: true (TypeScript 6 feature)
- **verbatimModuleSyntax**: true (preserves import/export syntax)

### `eslint.config.js`

Flat ESLint config using:
- `@eslint/js` recommended rules
- `typescript-eslint` recommended rules
- `eslint-plugin-react-hooks` (Rules of Hooks)
- `eslint-plugin-react-refresh` (Vite HMR boundaries)
- Ignores `dist/` directory
- Targets `**/*.{ts,tsx}` files

---

## Build & Development Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `start` | `npm run dev` | Alias for `dev` |
| `dev` | `vite` | Start Vite dev server with HMR |
| `build` | `tsc -b && vite build` | TypeScript type-check then production build |
| `lint` | `eslint .` | Run ESLint on the entire project |
| `preview` | `vite preview` | Preview production build locally |

---

## Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd pucc-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/` (default Vite port).

### Login (Development Mode)

The application uses a **mock login system** (`LoginService.ts`) for development. To log in:

1. Click the **"Login"** button in the header
2. Select a role from the dropdown (Admin, Cashier, PCB Verifier, etc.)
3. Click **"Login"**

No username/password is required in mock mode — the system simulates authentication by generating mock tokens.

### Production Build

```bash
npm run build
```

Output is generated in the `dist/` directory.

---

## Environment & API Configuration

The backend API endpoint is currently hardcoded in two files:

| File | Value |
|------|-------|
| `src/api/api.ts` | `baseURL: "http://10.173.17.106:9090/api/v1"` |
| `src/api/base.ts` | `export const BASE_URL = "http://10.173.17.106:9090/api/v1"` |

### API Endpoints Used

| Endpoint | Method | Service | Description |
|----------|--------|---------|-------------|
| `/puc-center/registration` | POST | `RegisterPucService` | Register new PUC center |
| `/puc-center/documents-upload/{centerID}` | POST | `UploadDocumentService` | Upload documents (multipart) |
| `/puc-center/center-status/{applicationNumber}` | GET | `ApplicationTrackerService` | Track application status |

> **Note**: Additional API endpoints are defined in the `services/menu/` directory services but are not listed here as they follow similar patterns.

---

## License

This project is a government portal developed for the Pollution Under Control Certificate management system under the Ministry of Road Transport & Highways, Government of India.

---
