// Auto-generated service for MonthlyPUCCCenterApplicationFeeStatusReportSiteVerifier
// When real API is ready, replace mock data with API calls

export const getReportData = async (): Promise<any[]> => {
  // TODO: Replace with API call: return await apiClient.get('/reports/...')
  return [
    {
        sNo: "1",
        officeName: "Contai",
        appNo: "WB1234",
        paymentDate: "12-05-2024",
        puccCentreName: "ABCD Center",
        appPaymentType: "New Application",
        paymentMode: "Online",
        paymentStatus: "SUCCESS",
        fee: "500",
        lateFee: "0",
        totalFee: "500",
        machineType: "Type A"
    },
    {
        sNo: "2",
        officeName: "Barasat",
        appNo: "WB4321",
        paymentDate: "22-05-2025",
        puccCentreName: "Barasat Auto Care",
        appPaymentType: "Renewal Application",
        paymentMode: "Cash",
        paymentStatus: "PENDING",
        fee: "300",
        lateFee: "50",
        totalFee: "350",
        machineType: "Type B"
    },
    {
        sNo: "3",
        officeName: "Barrackpore",
        appNo: "WB9876",
        paymentDate: "15-06-2023",
        puccCentreName: "Eco Emission Test",
        appPaymentType: "New Application",
        paymentMode: "Online",
        paymentStatus: "REJECT",
        fee: "500",
        lateFee: "0",
        totalFee: "500",
        machineType: "Type A"
    }
];
};
