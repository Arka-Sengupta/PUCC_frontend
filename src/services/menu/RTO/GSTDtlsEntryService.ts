// GSTDtlsEntryService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface GSTCenterDataType {
  id: string;
  CenterCode: string;
  Centername: string;
  Add: string;
  AuthPersonName: string;
  Mob: string;
  OffNum: string;
  Email: string;
  GstNum: string;
}

export const getGSTDtlsCenterDatabase = async (): Promise<Record<string, GSTCenterDataType>> => {
  // TODO: Replace with API call: return await apiClient.get('/rto/gst-dtls-database')
  return {
    a: { id: "a", Centername: "Center A", CenterCode: "WB0101", Email: "ABC@mail.com", Mob: "9999999999", Add: "XYZ", AuthPersonName: "ABCD", OffNum: "6666666666", GstNum: "ABCD1234" },
    b: { id: "b", Centername: "Center B", CenterCode: "AP0101", Email: "XYZ@mail.com", Mob: "8888888888", Add: "ABC", AuthPersonName: "ABCD", OffNum: "6666666666", GstNum: "ABCD1234" },
    c: { id: "c", Centername: "Center C", CenterCode: "MP0101", Email: "ASD@mail.com", Mob: "7777777777", Add: "QWE", AuthPersonName: "ABCD", OffNum: "6666666666", GstNum: "ABCD1234" },
    d: { id: "d", Centername: "Center D", CenterCode: "UP0101", Email: "QWE@mail.com", Mob: "6666666666", Add: "RST", AuthPersonName: "ABCD", OffNum: "6666666666", GstNum: "ABCD1234" },
    e: { id: "e", Centername: "Center E", CenterCode: "MH0101", Email: "GHI@mail.com", Mob: "5555555555", Add: "TUV", AuthPersonName: "ABCD", OffNum: "6666666666", GstNum: "ABCD1234" },
  };
};

const GSTDtlsEntryService = (data: any) => {
  console.log(data);
};
export default GSTDtlsEntryService;