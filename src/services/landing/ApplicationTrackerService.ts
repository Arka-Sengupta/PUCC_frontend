import api from "../../api/api";
import { BASE_URL } from "../../api/base";
export const getApplicationDetails = async (applicationNumber : String) =>{
    try{
        const response = await api.get(
            `${BASE_URL}/puc-center/center-status/${applicationNumber}`
        );
        return response.data;
    }catch(Error){
        console.error("Error Fetching API : ",Error);
        throw Error;
    }
}