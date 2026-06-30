// EditPUCUserService — submit action + data fetching
// When real API is ready, replace mock data with API calls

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
  // TODO: Replace with API call: return await apiClient.get('/user/edit-puc-user')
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