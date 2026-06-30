export interface EditPUCUserFormData {
  puccCenterCode: string;
  puccUserName: string;
  puccCenterName: string;
  address1: string;
  address2: string;
  pin: string;
  AuthPersonName: string;
  MobNo: string;
  OffNo: string;
  EmailID: string;
}

export const getEditPUCUserData = async (): Promise<EditPUCUserFormData> => {
  return {
    puccCenterCode: "WB0310155",
    puccUserName: "DEMOPUCCENTER",
    puccCenterName: "ABCDFG",
    address1: "ABC DEF",
    address2: "GHI JKL",
    pin: "700125",
    AuthPersonName: "XYZ",
    MobNo: "9999999999",
    OffNo: "",
    EmailID: "ABC@mail.com",
  };
};

const EditPUCUserService = (data: any) => {
  console.log(data);
};
export default EditPUCUserService;