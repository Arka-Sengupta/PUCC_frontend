// CenterMobileConfigurationApprovalService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface MobileConfigFormData {
  puccCenterCode: string;
  puccAuthName: string;
  address1: string;
  validFrom: string;
  validTo: string;
  reason: string;
}

export const getCenterMobileConfigurationData = async (): Promise<MobileConfigFormData> => {
  // TODO: Replace with API call: return await apiClient.get('/rto/mobile-config-approval')
  return {
    puccCenterCode: "WB0310155",
    puccAuthName: "DEMO PUC CENTER",
    address1: "ABC, DFG",
    validFrom: "2024-05-22",
    validTo: "2024-05-22",
    reason: "",
  };
};

const CenterMobileConfigurationApprovalService = (data: any) => {
  console.log(data);
};
export default CenterMobileConfigurationApprovalService;