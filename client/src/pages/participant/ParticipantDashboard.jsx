
import { CalendarDays, Ticket, Clock, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
function ParticipantDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const navigate = useNavigate();
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="login-brand">
          <CalendarDays size={30} />
          <span>Planora</span>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <h1>Welcome, {user.fullName || "Participant"}!</h1>
        <p>Discover events and manage your registrations.</p>

        <div className="dashboard-cards">
          <div className="dashboard-card clickable-card" onClick={() => navigate("/participant/events")}>
            <CalendarDays size={28} />
            <h3>Explore Events</h3>
            <p>Discover upcoming events.</p>
          </div>

          <div className="dashboard-card clickable-card" onClick={() => navigate("/participant/bookings")}>
            <Ticket size={28} />
            <h3>My Bookings</h3>
            <p>View your event registrations.</p>
          </div>

          <div className="dashboard-card clickable-card" onClick={() => navigate("/participant/bookings")}>
            <Clock size={28} />
            <h3>Booking History</h3>
            <p>Track your past bookings.</p>
          </div>

          <div className="dashboard-card">
            <User size={28} />
            <h3>My Profile</h3>
            <p>Manage your account details.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ParticipantDashboard;
