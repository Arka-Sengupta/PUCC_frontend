import { useEffect, useState } from "react";
import "../../../assets/styles/dashboardmenu.css";
import { downloadCenterCertificate } from "../../../services/menu/Download/downloadCertificateService";
import dummypdf from "../../../assets/dummy.pdf"

const PucCenterCertificatePage = () => {
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const centerCode = (sessionStorage.getItem("pucCenterCode")) || "";

    useEffect(() => {
        let objectUrl: string | null = null;

        const fetchCertificate = async () => {
            try {
                setIsLoading(true);
                const res = await downloadCenterCertificate(centerCode);
                const pdfBlob = res.data ? res.data : res; 

                // Create the temporary URL for the iframe
                objectUrl = URL.createObjectURL(pdfBlob);
                setPdfUrl(objectUrl);
            } catch (err) {
                console.error("Failed to load certificate", err);
                setError("Could not load the certificate. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };

        // fetchCertificate();

        return () => {
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
            }
        };
    }, [centerCode]);

    return (
        <div id="card_comp" className="container mt-4">
            <h4 className="mb-4" id="issuePUCcol">
                <strong>PUC Center Certificate</strong>
            </h4>
            
            <div className="d-flex justify-content-center">
                
                {/* The Native Browser iframe */}
                { (
                    <div className="embed-responsive embed-responsive-16by9" style={{ width: '100%', height: '75vh', border: '1px solid #ccc' }}>
                        <iframe 
                            // src={pdfUrl}
                            className="embed-responsive-item"
                            src={dummypdf}
                            width="100%" 
                            height="100%" 
                            title="PUC Center Certificate"
                            style={{   borderRadius:"5px", boxShadow:"rgba(0, 0, 0, 0.15) 0px 3px 3px 0px"}}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default PucCenterCertificatePage;