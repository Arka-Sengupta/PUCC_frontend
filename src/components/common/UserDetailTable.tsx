import React from "react";

interface UserDetailsProps {
  username: string;
  role: string;
}

const UserDetailsTable: React.FC<UserDetailsProps> = ({
  username,
  role,
}) => {
  return (
    <div className="mb-1">
      <table className="table table text-left">
        <tbody>
          <tr>
            <td>
              <strong>Username :</strong> {username}
            </td>
          </tr>
          
          <tr>
            <td>
            <strong>Role :</strong> {role}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default UserDetailsTable;