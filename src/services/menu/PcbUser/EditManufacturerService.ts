export interface ManufacturerData {
  id: string;
  manufacturerCode: string;
  manufacturerName: string;
  status: boolean;
  createdBy: string;
}

const mockManufacturers: ManufacturerData[] = [
  { id: "1", manufacturerCode: "BIVA", manufacturerName: "Biva Engineer India (OPC) Pvt. Ltd.", status: true, createdBy: "NIC TEST" },
  { id: "2", manufacturerCode: "DIGI", manufacturerName: "Digilin Devices", status: true, createdBy: "NIC TEST" },
  { id: "3", manufacturerCode: "GODA", manufacturerName: "Godawari advance technology", status: true, createdBy: "NIC TEST" },
  { id: "4", manufacturerCode: "UTKA", manufacturerName: "Utkal Electronics", status: true, createdBy: "NIC TEST" },
  { id: "5", manufacturerCode: "APMG", manufacturerName: "APM GROUPS", status: true, createdBy: "NIC TEST" },
  { id: "6", manufacturerCode: "TEDI", manufacturerName: "TEDI (INDIA) PRIVATE LIMITED", status: true, createdBy: "NIC TEST" },
  { id: "7", manufacturerCode: "VAST", manufacturerName: "VASTHI INSTRUMENTS PVT LTD", status: true, createdBy: "NIC TEST" },
  { id: "8", manufacturerCode: "EXCL", manufacturerName: "Excell Electronics", status: true, createdBy: "NIC TEST" },
  { id: "9", manufacturerCode: "PRZN", manufacturerName: "Prozone Engineers", status: true, createdBy: "NIC TEST" },
  { id: "10", manufacturerCode: "CAPE", manufacturerName: "Capelec", status: true, createdBy: "NIC TEST" }
];

export const getEditManufacturerData = async (): Promise<ManufacturerData[]> => {
  // Simulate an API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockManufacturers);
    }, 500);
  });
};
