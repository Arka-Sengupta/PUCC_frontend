export interface CalibrationRequest {
  id: string;
  centreCode: string;
  centreName: string;
  machineId: string;
  requestDate: string;
  status: string;
}

export const fetchPendingCalibrations = async (): Promise<CalibrationRequest[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  return [
    {
      id: "CAL-001",
      centreCode: "MH01001",
      centreName: "Mumbai Auto Center",
      machineId: "MAC-1020",
      requestDate: "2023-01-15",
      status: "PENDING"
    },
    {
      id: "CAL-002",
      centreCode: "MH02005",
      centreName: "Pune Emission Testing",
      machineId: "PET-9912",
      requestDate: "2023-02-10",
      status: "PENDING"
    }
  ];
};

export const approveCalibration = async (id: string, remark: string): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log(`Approving calibration ${id} with remark: ${remark}`);
  return true;
};

export const rejectCalibration = async (id: string, remark: string): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log(`Rejecting calibration ${id} with remark: ${remark}`);
  return true;
};
