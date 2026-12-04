
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  PlusCircle,
  Users,
  BarChart3,
  LogOut,
  LayoutDashboard,
  Settings,
  Search,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import "../admin/AdminDashboard.css";
import "./OrganiserDashboard.css";

function OrganiserDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="admin-layout organiser-layout">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <div className="logo-icon">
            <CalendarDays size={23} />
          </div>
          <span>Planora</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-navigation">
          <button className="sidebar-link active">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/organiser/create-event")}
          >
            <PlusCircle size={19} />
            <span>Create Event</span>
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/organiser/my-events")}
          >
            <CalendarDays size={19} />
            <span>My Events</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="profile-avatar">
              {(user.fullName || "O").charAt(0).toUpperCase()}
            </div>
            <div className="profile-details">
              <strong>{user.fullName || "Organiser"}</strong>
              <span>Event Organiser</span>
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
              Event Organiser
            </div>

            <div className="topbar-avatar">
              {(user.fullName || "O").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Dashboard */}
        <div className="admin-content">

          <section className="admin-welcome">
            <div>
              <span className="welcome-tag">ORGANISER OVERVIEW</span>

              <h1>
                Welcome back, {user.fullName || "Organiser"}!
              </h1>

              <p>
                Manage your events and track participant registrations.
              </p>
            </div>

            <button
              className="admin-primary-button"
              onClick={() => navigate("/organiser/create-event")}
            >
              <PlusCircle size={18} />
              Create Event
            </button>
          </section>

          {/* Quick Actions */}
          <section className="admin-section">
            <div className="section-heading">
              <div>
                <h2>Event Management</h2>
                <p>Everything you need to manage your events</p>
              </div>
            </div>

            <div className="admin-management-grid organiser-actions">

              <button
                className="management-card"
                onClick={() => navigate("/organiser/create-event")}
              >
                <div className="management-icon purple">
                  <PlusCircle size={22} />
                </div>

                <div>
                  <h3>Create New Event</h3>
                  <p>Create, organise and publish your events.</p>
                </div>

                <ChevronRight size={18} />
              </button>

              <button
                className="management-card"
                onClick={() => navigate("/organiser/my-events")}
              >
                <div className="management-icon blue">
                  <CalendarDays size={22} />
                </div>

                <div>
                  <h3>My Events</h3>
                  <p>View and manage your published events.</p>
                </div>

                <ChevronRight size={18} />
              </button>

              <div className="management-card organiser-coming-soon">
                <div className="management-icon orange">
                  <Users size={22} />
                </div>

                <div>
                  <h3>Participants</h3>
                  <p>Participant management coming soon.</p>
                </div>
              </div>

              <div className="management-card organiser-coming-soon">
                <div className="management-icon green">
                  <BarChart3 size={22} />
                </div>

                <div>
                  <h3>Event Reports</h3>
                  <p>Event performance reports coming soon.</p>
                </div>
              </div>

            </div>
          </section>

          {/* Quick Information */}
          <section className="admin-section organiser-info-section">
            <div className="section-heading">
              <div>
                <h2>Getting Started</h2>
                <p>Make the most of your Planora organiser workspace</p>
              </div>
            </div>

            <div className="organiser-info-card">
              <div className="management-icon purple">
                <CalendarDays size={25} />
              </div>

              <div>
                <h3>Ready to host an event?</h3>
                <p>
                  Start by creating an event, adding its details,
                  setting its capacity and publishing it for participants.
                </p>
              </div>

              <button
                className="admin-primary-button"
                onClick={() => navigate("/organiser/create-event")}
              >
                Get Started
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

export default OrganiserDashboard;
