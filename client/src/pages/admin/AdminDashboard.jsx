
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Users,
  CalendarDays,
  BarChart3,
  LogOut,
  Ticket,
  LayoutDashboard,
  Settings,
  Bell,
  Search,
  ChevronRight,
  Activity,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

import api from "../../services/api";
import "./AdminDashboard.css";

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

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers,
      icon: Users,
      color: "purple",
      description: "Registered platform users",
    },
    {
      title: "Total Events",
      value: stats?.totalEvents,
      icon: CalendarDays,
      color: "blue",
      description: "Events on Planora",
    },
    {
      title: "Total Bookings",
      value: stats?.totalBookings,
      icon: Ticket,
      color: "orange",
      description: "All event bookings",
    },
    {
      title: "Published Events",
      value: stats?.publishedEvents,
      icon: CheckCircle,
      color: "cyan",
      description: "Currently published",
    },
  ];

  const bookingStats = [
    {
      title: "Confirmed",
      value: stats?.confirmedBookings,
      icon: CheckCircle,
      color: "green",
    },
    {
      title: "Cancelled",
      value: stats?.cancelledBookings,
      icon: XCircle,
      color: "red",
    },
    {
      title: "Waitlisted",
      value: stats?.waitlistedBookings,
      icon: Clock,
      color: "orange",
    },
  ];

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin",
      active: true,
    },
    {
      title: "User Management",
      icon: Users,
      path: "/admin/users",
    },
    {
      title: "Event Management",
      icon: CalendarDays,
      path: "/admin/events",
    },
    {
      title: "Platform Reports",
      icon: BarChart3,
      path: "/admin/reports",
    },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <div className="logo-icon">
            <ShieldCheck size={23} />
          </div>
          <span>Planora</span>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                className={`sidebar-link ${item.active ? "active" : ""}`}
                onClick={() => navigate(item.path)}
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <Settings size={20} />
            <span>Platform Settings</span>
          </div>

          <div className="admin-profile">
            <div className="profile-avatar">
              {(user.fullName || "A").charAt(0).toUpperCase()}
            </div>

            <div className="profile-details">
              <strong>{user.fullName || "Super Admin"}</strong>
              <span>Super Administrator</span>
            </div>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div className="admin-search">
            <Search size={18} />
            <input type="text" placeholder="Search anything..." />
          </div>

          <div className="topbar-right">
            <div className="admin-role-badge">
              <ShieldCheck size={15} />
              Super Admin
            </div>

            <div className="topbar-avatar">
              {(user.fullName || "A").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="admin-content">
          {/* Page Heading */}
          <section className="admin-welcome">
            <div>
              <span className="welcome-tag">ADMIN OVERVIEW</span>
              <h1>Welcome back, {user.fullName || "Admin"}!</h1>
              <p>
                Here's what's happening across your Planora platform.
              </p>
            </div>

            <button
              className="admin-primary-button"
              onClick={() => navigate("/admin/events")}
            >
              <CalendarDays size={17} />
              Manage Events
            </button>
          </section>

          {error && <div className="admin-error">{error}</div>}

          {/* Main Statistics */}
          <section className="admin-section">
            <div className="section-heading">
              <div>
                <h2>Platform Overview</h2>
                <p>Monitor your platform performance</p>
              </div>
              <span className="live-indicator">
                <span></span> Live Statistics
              </span>
            </div>

            <div className="admin-stat-grid">
              {statCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    className={`admin-stat-card ${card.color}`}
                    key={card.title}
                  >
                    <div className="stat-card-top">
                      <div className="stat-icon">
                        <Icon size={23} />
                      </div>
                      <Activity size={18} className="stat-decoration" />
                    </div>

                    <h3>{card.title}</h3>

                    <div className="stat-value">
                      {stats ? card.value ?? 0 : "—"}
                    </div>

                    <p>{card.description}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Booking Statistics */}
          <section className="admin-section">
            <div className="section-heading">
              <div>
                <h2>Booking Insights</h2>
                <p>Overview of participant booking activity</p>
              </div>
            </div>

            <div className="booking-stat-grid">
              {bookingStats.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="booking-stat-card" key={item.title}>
                    <div className={`booking-icon ${item.color}`}>
                      <Icon size={21} />
                    </div>

                    <div>
                      <p>{item.title} Bookings</p>
                      <h3>{stats ? item.value ?? 0 : "—"}</h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Management Section */}
          <section className="admin-section">
            <div className="section-heading">
              <div>
                <h2>Manage Your Platform</h2>
                <p>Quick access to administrative operations</p>
              </div>
            </div>

            <div className="admin-management-grid">
              <button
                className="management-card"
                onClick={() => navigate("/admin/users")}
              >
                <div className="management-icon purple">
                  <Users size={24} />
                </div>
                <div>
                  <h3>User Management</h3>
                  <p>View users and manage their roles.</p>
                </div>
                <ChevronRight size={20} />
              </button>

              <button
                className="management-card"
                onClick={() => navigate("/admin/events")}
              >
                <div className="management-icon blue">
                  <CalendarDays size={24} />
                </div>
                <div>
                  <h3>Event Management</h3>
                  <p>Monitor and manage platform events.</p>
                </div>
                <ChevronRight size={20} />
              </button>

              <button
                className="management-card"
                onClick={() => navigate("/admin/reports")}
              >
                <div className="management-icon orange">
                  <BarChart3 size={24} />
                </div>
                <div>
                  <h3>Platform Reports</h3>
                  <p>View booking and platform statistics.</p>
                </div>
                <ChevronRight size={20} />
              </button>
            </div>
          </section>

          <footer className="admin-footer">
            © 2026 Planora. Smart Event Management Platform.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
