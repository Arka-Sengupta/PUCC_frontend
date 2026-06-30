// MachineModificationApprovalService (site-verifier) — submit action + data fetching
// Imports shared types and data from the Machine service
// When real API is ready, replace with site-verifier-specific API call

export type { MachineInfo, MachineVerificationRecord } from "../Machine/MachineModificationApprovalService";
export { getMachineVerificationRecords } from "../Machine/MachineModificationApprovalService";

const MachineModificationApprovalService = (data: any) => {
  console.log(data);
};
export default MachineModificationApprovalService;