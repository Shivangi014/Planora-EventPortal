
import { useEffect, useState } from "react";
import { Users, RefreshCw } from "lucide-react";
import api from "../../services/api";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedRoles, setSelectedRoles] = useState({});
  const [message, setMessage] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/Admin/users");
      setUsers(response.data);
    } catch (err) {
      setError("Unable to load users. Please check your admin login.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAssignRole = async (userId) => {
    const role = selectedRoles[userId];

    if (!role) {
      setError("Please select a role first.");
      return;
    }

    try {
      await api.post(`/Admin/users/${userId}/roles/${role}`);
      setMessage(`${role} role assigned successfully.`);
      await fetchUsers();
    } catch (err) {
      setError("Unable to assign role.");
    }
  };

  const handleRemoveRole = async (userId, role) => {
    if (!window.confirm(`Remove ${role} role from this user?`)) return;

    try {
      await api.delete(`/Admin/users/${userId}/roles/${role}`);
      setMessage(`${role} role removed successfully.`);
      await fetchUsers();
    } catch (err) {
      setError("Unable to remove role.");
    }
  };

  return (
    <div className="dashboard-content">
      <h1><Users size={28} /> User Management</h1>
      <p>View users and manage their assigned roles.</p>

      <button className="login-button" onClick={fetchUsers}>
        <RefreshCw size={16} /> Refresh Users
      </button>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}
      {loading && <p>Loading users...</p>}

      {!loading && !error && (
        <div className="user-table-wrapper">
          <table className="user-table">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Email</th>
                <th>Assigned Roles</th>
                <th>Manage Roles</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>
                    {user.roles?.map((role) => (
                      <div key={role}>
                        {role}
                        <button
                          className="remove-role-button"
                          onClick={() => handleRemoveRole(user.id, role)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </td>
                  <td>
                    <select
                      value={selectedRoles[user.id] || ""}
                      onChange={(e) =>
                        setSelectedRoles({
                          ...selectedRoles,
                          [user.id]: e.target.value,
                        })
                      }
                    >
                      <option value="">Select role</option>
                      <option value="Participant">Participant</option>
                      <option value="EventOrganiser">EventOrganiser</option>
                      <option value="SuperAdmin">SuperAdmin</option>
                    </select>

                    <button
                      className="login-button"
                      onClick={() => handleAssignRole(user.id)}
                    >
                      Assign
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UserManagement;
