// Report service: AETSReport Admin
// When real API is ready, replace the return values with API calls

export interface AETSRecord {
  OffName: string;
  VehicleCat: string;
  TotAppRecieved: string;
  TotFreshRenwOfPUCCwithoutLateFee: string;
  TotFreshRenwOfPUCCwithLateFee: string;
  TotFeeRealised: string;
  TotPUCCLateFeeAt500: string;
}

export const getAETSReportData = async (): Promise<AETSRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/reports/admin/aets')
  return [
    { OffName: "Contai",      VehicleCat: "LGV", TotAppRecieved: "3", TotFreshRenwOfPUCCwithoutLateFee: "3", TotFreshRenwOfPUCCwithLateFee: "0", TotFeeRealised: "0", TotPUCCLateFeeAt500: "0" },
    { OffName: "Barrackpore", VehicleCat: "LGV", TotAppRecieved: "4", TotFreshRenwOfPUCCwithoutLateFee: "4", TotFreshRenwOfPUCCwithLateFee: "0", TotFeeRealised: "0", TotPUCCLateFeeAt500: "0" },
    { OffName: "Barasat",     VehicleCat: "LGV", TotAppRecieved: "6", TotFreshRenwOfPUCCwithoutLateFee: "6", TotFreshRenwOfPUCCwithLateFee: "0", TotFeeRealised: "0", TotPUCCLateFeeAt500: "3" },
  ];
};
