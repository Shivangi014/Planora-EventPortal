
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  PlusCircle,
  Users,
  BarChart3,
  LogOut,
} from "lucide-react";

function OrganiserDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="login-brand">
          <CalendarDays size={30} />
          <span>Planora</span>
        </div>

        <button onClick={handleLogout}>
          <LogOut size={16} /> Logout
        </button>
      </header>

      <main className="dashboard-content">
        <h1>Welcome, {user.fullName || "Organiser"}!</h1>
        <p>Manage your events and track participant registrations.</p>

        <div className="dashboard-cards">
          <div className="dashboard-card clickable-card" onClick={() => navigate("/organiser/create-event")}>
            <PlusCircle size={28} />
            <h3>Create Event</h3>
            <p>Create and publish new events.</p>
          </div>

          <div className="dashboard-card clickable-card" onClick={() => navigate("/organiser/my-events")}>
            <CalendarDays size={28} />
            <h3>My Events</h3>
            <p>View and manage your events.</p>
          </div>

          <div className="dashboard-card clickable-card">
            <Users size={28} />
            <h3>Participants</h3>
            <p>Track event registrations.</p>
          </div>

          <div className="dashboard-card clickable-card">
            <BarChart3 size={28} />
            <h3>Event Reports</h3>
            <p>Review event performance.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrganiserDashboard;

