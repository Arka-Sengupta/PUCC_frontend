import { downloadCenterCertificateDetails,downloadCenterCertificate } from "../../../services/menu/Download/DownloadCertificateService";
const DownloadPUCCertificatePage = () =>{
  const certificateDtls = downloadCenterCertificateDetails();
  const downloadHandler = () =>{
    console.log("Certificate Download Initiated!");
    const centercode = sessionStorage.getItem("pucCenterCode");
    const fetchData = async() =>{
      downloadCenterCertificate(centercode||"");
    }
    fetchData;
  };
  return(
    <div className="container mt-4" id="card_comp">
      <div id="issuePUCcol" className="mb-4">
        <h4><strong>Download PUC Certificate</strong></h4>
      </div>
      <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
        <div className="row px-md-4 mb-4">
            <div className="d-flex flex-row gap-4 text-center justify-content-center">
                <p className="mb-0 fw-bold text-nowrap">
                    Center Name :
                </p>
                  <div className="mb-0 text-break">
                    {certificateDtls.map((cert,index)=>(
                      <p key={index}>
                        {cert.centerName}
                      </p>
                    ))}
                </div>
            </div>
        </div>
        <div className="text-center d-flex flex-row justify-content-center text-success mb-3">
         <span>Please click the button below to download the PUCC Certificate.</span>
        </div>
        <div className="d-flex flex-row justify-content-center">
          <button className="btn btn-secondary btn-sm" onClick={downloadHandler}>
              Download PUCC Certificate
          </button>
        </div>
      </div>
    </div>
  );
}
export default DownloadPUCCertificatePage;