// PucCenterList service — PDF export + data fetching + states
// When real API is ready, replace mock data with API calls

export interface PucCenterRecord {
  id: number;
  code: string;
  name: string;
  address: string;
  type: string;
}

export const getPucCenterList = async (): Promise<PucCenterRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/pucc-center/list')
  return [
    { id: 1,  code: "PUC001",   name: "ABC", address: "Kolkata",      type: "Diesel" },
    { id: 2,  code: "PUC002",   name: "DEF", address: "Mumbai",       type: "Petrol" },
    { id: 3,  code: "PUC003",   name: "GHI", address: "Delhi",        type: "CNG" },
    { id: 4,  code: "PUC004",   name: "HIJ", address: "Ahmedhabad",   type: "Diesel" },
    { id: 5,  code: "PUC005",   name: "IJK", address: "Patna",        type: "CNG" },
    { id: 6,  code: "PUC006",   name: "JKL", address: "Pune",         type: "Petrol" },
    { id: 7,  code: "PUC007",   name: "KLM", address: "Chennai",      type: "Diesel" },
    { id: 8,  code: "PUC008",   name: "LMN", address: "Hyderabad",    type: "Diesel" },
    { id: 9,  code: "PUC009",   name: "MNO", address: "Amaravati",    type: "Petrol" },
    { id: 10, code: "PUC0010",  name: "NOP", address: "Lucknow",      type: "CNG" },
    { id: 11, code: "PUC0011",  name: "NPQ", address: "Chandigarh",   type: "Diesel" },
    { id: 12, code: "PUC0012",  name: "PQR", address: "Ranchi",       type: "Petrol" },
    { id: 13, code: "PUC0013",  name: "QRS", address: "Bilaspore",    type: "Diesel" },
    { id: 14, code: "PUC0014",  name: "RST", address: "Guwahati",     type: "CNG" },
    { id: 15, code: "PUC0015",  name: "STU", address: "Imphal",       type: "Diesel" },
    { id: 16, code: "PUC0016",  name: "TUV", address: "Jaipur",       type: "Petrol" },
    { id: 17, code: "PUC0017",  name: "UVW", address: "Trivandrum",   type: "Diesel" },
    { id: 18, code: "PUC0018",  name: "VWX", address: "Shimla",       type: "Diesel" },
    { id: 19, code: "PUC0019",  name: "WXY", address: "Srinagar",     type: "Diesel" },
    { id: 20, code: "PUC0020",  name: "XYZ", address: "Durgapur",     type: "Petrol" },
    { id: 21, code: "PUC0021",  name: "BCD", address: "Bangalore",    type: "Petrol" },
  ];
};

export const PucCenterList = () => {
  console.log("Exporting PDF...");
};