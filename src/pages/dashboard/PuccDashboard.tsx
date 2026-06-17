// import { useEffect, useState } from "react";
// import UserDetailsTable from "../../components/common/UserDetailTable";
// import "../../assets/styles/dashboardmenu.css";

// interface User {
//   username: string;
//   role: string;
// }

// const PuccDashboard = () => {
//   const [userData, setUserData] = useState<User | null>(null);

//   useEffect(() => {
//     const hasReloaded = sessionStorage.getItem("hasReloaded");
//     if (!hasReloaded) {
//       sessionStorage.setItem("hasReloaded", "true");
//       window.location.reload();
//       return;
//     }
//     const storedUser = sessionStorage.getItem("user");

//     if (storedUser) {
//       const parsedUser = JSON.parse(storedUser);

//       setUserData({
//         username: parsedUser.username,
//         role: parsedUser.role,
//       });
//     }
//   }, []);

//   return (
//     <div className="container mt-4"id="card_comp">
//       <h3 className="text-center mb-4">
//         <strong>PUCC Dashboard</strong>
//       </h3>

//       {userData ? (
//         <>
//           <UserDetailsTable
//             username={userData.username}
//             role={userData.role}
//           />

//           {/*FUTURE CONTENT*/}
//         </>
//       ) : (
//         <div className="text-danger text-center">
//           No user data found
//         </div>
//       )}
//     </div>
//   );
// };

// export default PuccDashboard;

import { useEffect, useState } from "react";
import UserDetailsTable from "../../components/common/UserDetailTable";
import "../../assets/styles/dashboardmenu.css";

interface User {
  username: string;
  role: string;
}

interface PucCenter {
  centerName: string;
  authorisedPersonName: string;
  mobileNo: string;
  emailId: string;
  address1: string;
  pincode: string;
  approveStatus: string;
  payment1Status: string;
  payment2Status: string;
  pucCenterCertificateUrl: string;
}

const PuccDashboard = () => {
  const [userData, setUserData] = useState<User | null>(null);
  const [pucData, setPucData] = useState<PucCenter | null>(null);

  useEffect(() => {
    const hasReloaded = sessionStorage.getItem("hasReloaded");
    if (!hasReloaded) {
      sessionStorage.setItem("hasReloaded", "true");
      window.location.reload();
      return;
    }

    const storedUser = sessionStorage.getItem("user");

    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);

      setUserData({
        username: parsedUser.username,
        role: parsedUser.role,
      });
    }

    
    fetchPucDetails();
  }, []);

  const fetchPucDetails = async () => {
    try {
      // const data = await getPucCenterDetails();
      // setPucData(data);
      setPucData(null);
    } catch (error) {
      console.error("Failed to fetch PUC data", error);
    }
  };

  return (
    <div className="container mt-4" id="card_comp">
      <h3 className="text-center mb-4">
        <strong>PUCC Dashboard</strong>
      </h3>

      {userData ? (
        <>
          <UserDetailsTable
            username={userData.username}
            role={userData.role}
          />

         
          {pucData && (
            <div className="card mt-4 shadow">
              <div className="card-header">
                <strong>PUC Center Details</strong>
              </div>
              <div className="card-body">
                <p><strong>Center Name:</strong> {pucData.centerName}</p>
                <p><strong>Authorized Person:</strong> {pucData.authorisedPersonName}</p>
                <p><strong>Mobile:</strong> {pucData.mobileNo}</p>
                <p><strong>Email:</strong> {pucData.emailId}</p>
                <p><strong>Address:</strong> {pucData.address1}</p>
                <p><strong>Pincode:</strong> {pucData.pincode}</p>
                <p><strong>Approval Status:</strong> {pucData.approveStatus}</p>
                <p><strong>Payment 1:</strong> {pucData.payment1Status}</p>
                <p><strong>Payment 2:</strong> {pucData.payment2Status}</p>

                {pucData.pucCenterCertificateUrl && (
                  <a
                    href={pucData.pucCenterCertificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-success mt-2"
                  >
                    View Certificate
                  </a>
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="text-danger text-center">
          No user data found
        </div>
      )}
    </div>
  );
};

export default PuccDashboard;