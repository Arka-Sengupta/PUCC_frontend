import { useEffect, useState } from "react";
import UserDetailsTable from "../../components/common/UserDetailTable";
import "../../assets/styles/dashboardmenu.css";
import { useNavigate } from "react-router-dom";

interface User {
  username: string;
  role: string;
}

const SuperAdminDashboard = () => {
  const [userData, setUserData] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = () => {
      const storedUser = sessionStorage.getItem("user");
      
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUserData(parsedUser);
      }
    };

    loadUser();

    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  useEffect(() => {
    if (!sessionStorage.getItem("reloaded")) {
      sessionStorage.setItem("reloaded", "true");
      window.location.reload();
    }
    
    const storedUser = sessionStorage.getItem("user");
    navigate("/super-admin-dashboard/", { replace: true });

    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);

      setUserData({
        username: parsedUser.username,
        role: parsedUser.role,
      });
    }
  }, [navigate]);

  return (
    <div className="container mt-4" id="card_comp">
      <h3 className="text-center mb-4">
        <strong>Super Admin Dashboard</strong>
      </h3>

      {userData ? (
        <>
          <UserDetailsTable
            username={userData.username}
            role={userData.role}
          />

          {/* future super admin   content */}
        </>
      ) : (
        <div className="text-danger text-center">
          No user data found
        </div>
      )}
    </div>
  );
};

export default SuperAdminDashboard;
