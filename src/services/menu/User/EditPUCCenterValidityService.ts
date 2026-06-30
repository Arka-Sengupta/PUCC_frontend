export interface EditCenterValidityFormData {
  puccCenterCode: string;
  puccAuthName: string;
  puccMachineType: string;
  address1: string;
  ExistingCenterValidFrom: string;
  ExistingCenterValidTo: string;
  NewCenterValidFrom: string;
  NewCenterValidTo: string;
  Reason: string;
}

export const getEditCenterValidityData = async (): Promise<EditCenterValidityFormData> => {
  return {
    puccCenterCode: "WB0310155",
    puccAuthName: "DEMOPUCCENTER",
    puccMachineType: "Opacity Meter",
    address1: "ABC DEF",
    ExistingCenterValidFrom: "2026-01-01",
    ExistingCenterValidTo: "2027-01-01",
    NewCenterValidFrom: "2026-05-05",
    NewCenterValidTo: "2027-05-05",
    Reason: "",
  };
};

const EditPUCCenterValidityService = (data: any) => {
  console.log(data);
};
export default EditPUCCenterValidityService;
