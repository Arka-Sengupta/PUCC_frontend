import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export const issuePUCCertificate = async (
    centerId:string
)=>{
    try{
        const res = await api.get(
            `${BASE_URL}/puc-center/download-center-certificate/${centerId}`  
        );
        return res.data;
    }catch(e){
        console.error("Error fetching certificate Data : ",e);
        throw e;
    }
};