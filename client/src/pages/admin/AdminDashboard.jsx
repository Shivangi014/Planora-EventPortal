
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Users,
  CalendarDays,
  BarChart3,
  LogOut,
  Ticket,
} from "lucide-react";
import api from "../../services/api";

function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/Admin/dashboard");
        setStats(response.data);
      } catch {
        setError("Unable to load dashboard statistics.");
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const cards = [
    { title: "Total Users", value: stats?.totalUsers, icon: Users },
    { title: "Total Events", value: stats?.totalEvents, icon: CalendarDays },
    { title: "Published Events", value: stats?.publishedEvents, icon: BarChart3 },
    { title: "Total Bookings", value: stats?.totalBookings, icon: Ticket },
    { title: "Confirmed Bookings", value: stats?.confirmedBookings, icon: Ticket },
    { title: "Cancelled Bookings", value: stats?.cancelledBookings, icon: Ticket },
    { title: "Waitlisted Bookings", value: stats?.waitlistedBookings, icon: Users },
  ];

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="login-brand">
          <ShieldCheck size={30} />
          <span>Planora Admin</span>
        </div>

        <button onClick={handleLogout}>
          <LogOut size={16} /> Logout
        </button>
      </header>

      <main className="dashboard-content">
        <h1>Welcome, {user.fullName || "Super Admin"}!</h1>
        <p>Monitor and manage your Planora platform.</p>

        {error && <p className="error-message">{error}</p>}

        <div className="dashboard-cards">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div className="dashboard-card" key={card.title}>
                <Icon size={28} />
                <h3>{card.title}</h3>
                <h2>{stats ? card.value : "Loading..."}</h2>
              </div>
            );
          })}
        </div>

        <div className="dashboard-cards">
          <div
            className="dashboard-card clickable-card"
            onClick={() => navigate("/admin/users")}
          >
            <Users size={28} />
            <h3>User Management</h3>
            <p>View users and manage their roles.</p>
          </div>

          <div className="dashboard-card clickable-card" onClick={() => navigate("/admin/events")}>
            <CalendarDays size={28} />
            <h3>Event Management</h3>
            <p>Monitor platform events.</p>
          </div>

          <div className="dashboard-card clickable-card" onClick={() => navigate("/admin/reports")}>
            <BarChart3 size={28} />
            <h3>Platform Reports</h3>
            <p>View platform statistics.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
