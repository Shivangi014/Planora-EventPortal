
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Ticket,
  Clock,
  User,
  LogOut,
  LayoutDashboard,
  Search,
  ShieldCheck,
  ChevronRight,
  Compass,
} from "lucide-react";

import "../admin/AdminDashboard.css";
import "./ParticipantDashboard.css";

function ParticipantDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="admin-layout participant-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <div className="logo-icon">
            <CalendarDays size={23} />
          </div>
          <span>Planora</span>
        </div>

        <p className="sidebar-label">MY WORKSPACE</p>

        <nav className="sidebar-navigation">
          <button className="sidebar-link active">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/participant/events")}
          >
            <Compass size={19} />
            <span>Explore Events</span>
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/participant/bookings")}
          >
            <Ticket size={19} />
            <span>My Bookings</span>
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/participant/bookings")}
          >
            <Clock size={19} />
            <span>Booking History</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="profile-avatar">
              {(user.fullName || "P").charAt(0).toUpperCase()}
            </div>

            <div className="profile-details">
              <strong>{user.fullName || "Participant"}</strong>
              <span>Participant</span>
            </div>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div className="admin-search">
            <Search size={17} />
            <input placeholder="Search anything..." />
          </div>

          <div className="topbar-right">
            <div className="admin-role-badge">
              <ShieldCheck size={16} />
              Participant
            </div>

            <div className="topbar-avatar">
              {(user.fullName || "P").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="admin-content">
          <section className="admin-welcome">
            <div>
              <span className="welcome-tag">PARTICIPANT OVERVIEW</span>

              <h1>
                Welcome back, {user.fullName || "Participant"}!
              </h1>

              <p>
                Discover exciting events and manage your registrations.
              </p>
            </div>

            <button
              className="admin-primary-button"
              onClick={() => navigate("/participant/events")}
            >
              <Compass size={18} />
              Explore Events
            </button>
          </section>

          {/* Quick Actions */}
          <section className="admin-section">
            <div className="section-heading">
              <div>
                <h2>Your Event Activities</h2>
                <p>Everything you need to manage your participation</p>
              </div>
            </div>

            <div className="admin-management-grid participant-actions">
              <button
                className="management-card"
                onClick={() => navigate("/participant/events")}
              >
                <div className="management-icon purple">
                  <CalendarDays size={22} />
                </div>

                <div>
                  <h3>Explore Events</h3>
                  <p>Discover and register for upcoming events.</p>
                </div>

                <ChevronRight size={18} />
              </button>

              <button
                className="management-card"
                onClick={() => navigate("/participant/bookings")}
              >
                <div className="management-icon blue">
                  <Ticket size={22} />
                </div>

                <div>
                  <h3>My Bookings</h3>
                  <p>View your confirmed and waitlisted bookings.</p>
                </div>

                <ChevronRight size={18} />
              </button>

              <button
                className="management-card"
                onClick={() => navigate("/participant/bookings")}
              >
                <div className="management-icon orange">
                  <Clock size={22} />
                </div>

                <div>
                  <h3>Booking History</h3>
                  <p>Review your previous event registrations.</p>
                </div>

                <ChevronRight size={18} />
              </button>

              <div className="management-card participant-profile-card">
                <div className="management-icon green">
                  <User size={22} />
                </div>

                <div>
                  <h3>My Profile</h3>
                  <p>Account details and profile management.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Getting Started */}
          <section className="admin-section">
            <div className="section-heading">
              <div>
                <h2>Get Started with Planora</h2>
                <p>Your next experience is waiting for you</p>
              </div>
            </div>

            <div className="participant-info-card">
              <div className="management-icon purple">
                <CalendarDays size={25} />
              </div>

              <div>
                <h3>Find your next event!</h3>
                <p>
                  Explore available events, choose your favourites
                  and reserve your place through Planora.
                </p>
              </div>

              <button
                className="admin-primary-button"
                onClick={() => navigate("/participant/events")}
              >
                Browse Now
              </button>
            </div>
          </section>

          <footer className="admin-footer">
            © 2026 Planora. Smart Event Management Portal.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default ParticipantDashboard;
