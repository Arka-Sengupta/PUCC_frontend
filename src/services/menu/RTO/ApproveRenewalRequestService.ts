// ApproveRenewalRequestService — renewal request records for RTO
// When real API is ready, replace the return values with API calls

export interface RenewalRequestRecord {
  AppNo: string;
  PuCCenterCode: string;
  PucCenterName: string;
  Add1: string;
  RequestDate: string;
  PuccApprStatus: string;
}

export const getRenewalRequestList = async (): Promise<RenewalRequestRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/rto/renewal-requests')
  return [
    { AppNo: "WBAB1234", PuCCenterCode: "ABCD", PucCenterName: "XYZ", Add1: "ASDF GHJK", RequestDate: "01/01/2026", PuccApprStatus: "Approved" },
    { AppNo: "WBAB2345", PuCCenterCode: "ABCD", PucCenterName: "XYZ", Add1: "ASDF GHJK", RequestDate: "01/01/2026", PuccApprStatus: "Approved" },
    { AppNo: "WBAB3456", PuCCenterCode: "ABCD", PucCenterName: "XYZ", Add1: "ASDF GHJK", RequestDate: "01/01/2026", PuccApprStatus: "Approved" },
    { AppNo: "WBAB4567", PuCCenterCode: "ABCD", PucCenterName: "XYZ", Add1: "ASDF GHJK", RequestDate: "01/01/2026", PuccApprStatus: "Approved" },
    { AppNo: "WBAB1234", PuCCenterCode: "ABCD", PucCenterName: "XYZ", Add1: "ASDF GHJK", RequestDate: "01/01/2026", PuccApprStatus: "Approved" },
    { AppNo: "WBAB2345", PuCCenterCode: "ABCD", PucCenterName: "XYZ", Add1: "ASDF GHJK", RequestDate: "01/01/2026", PuccApprStatus: "Approved" },
    { AppNo: "WBAB3456", PuCCenterCode: "ABCD", PucCenterName: "XYZ", Add1: "ASDF GHJK", RequestDate: "01/01/2026", PuccApprStatus: "Approved" },
    { AppNo: "WBAB4567", PuCCenterCode: "ABCD", PucCenterName: "XYZ", Add1: "ASDF GHJK", RequestDate: "01/01/2026", PuccApprStatus: "Approved" },
  ];
};
