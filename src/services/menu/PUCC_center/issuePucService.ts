import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export const getVehicleDetails = async (vehicleNumber: string) => {
  try {
    const response = await api.get(
      `${BASE_URL}/certificate/${vehicleNumber}/vehicle-dlls`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching vehicle details:", error);
    throw error;
  }
};