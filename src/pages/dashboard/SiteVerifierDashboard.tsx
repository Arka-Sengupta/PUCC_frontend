import { useEffect, useState } from "react";
import UserDetailsTable from "../../components/common/UserDetailTable";
import "../../assets/styles/dashboardmenu.css";

interface User {
  username: string;
  role: string;
}

const SiteVerifierDashboard = () => {
  const [userData, setUserData] = useState<User | null>(null);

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
  }, []);

  return (
    <div className="container mt-4" id="card_comp">
      <h3 className="text-center mb-4">
        <strong>Site verifier Dashboard</strong>
      </h3>

      {userData ? (
        <>
          <UserDetailsTable
            username={userData.username}
            role={userData.role}
          />

          {/*FUTURE CONTENT*/}
        </>
      ) : (
        <div className="text-danger text-center">
          No user data found
        </div>
      )}
    </div>
  );
};

export default SiteVerifierDashboard;