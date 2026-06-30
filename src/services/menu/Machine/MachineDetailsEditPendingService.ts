// MachineDetailsEditPendingService — pending machine edit requests
// When real API is ready, replace the return values with API calls

export interface PendingMachineEditRecord {
  puccCode: string;
  AppID: string;
  PuccAuthName: string;
  PuccAddress: string;
  RequestDate: string;
}

export const getPendingMachineEditList = async (): Promise<PendingMachineEditRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/machine/edit-pending')
  return [
    { puccCode: "WB01010", AppID: "WBABCD", PuccAuthName: "ABCD", PuccAddress: "CDEF", RequestDate: "01/08/2026" },
    { puccCode: "AP01011", AppID: "APABCD", PuccAuthName: "ABCD", PuccAddress: "CDEF", RequestDate: "01/07/2026" },
    { puccCode: "AR01012", AppID: "ARABCD", PuccAuthName: "ABCD", PuccAddress: "CDEF", RequestDate: "01/06/2026" },
    { puccCode: "CH01013", AppID: "CHABCD", PuccAuthName: "ABCD", PuccAddress: "CDEF", RequestDate: "01/05/2026" },
    { puccCode: "CG01014", AppID: "CGABCD", PuccAuthName: "ABCD", PuccAddress: "CDEF", RequestDate: "01/04/2026" },
    { puccCode: "GJ01015", AppID: "GJABCD", PuccAuthName: "ABCD", PuccAddress: "CDEF", RequestDate: "01/03/2026" },
    { puccCode: "MH01016", AppID: "MHABCD", PuccAuthName: "ABCD", PuccAddress: "CDEF", RequestDate: "01/02/2026" },
  ];
};
