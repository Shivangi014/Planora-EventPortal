
import { useEffect, useState } from "react";
import { BarChart3, Users, CalendarDays, Ticket } from "lucide-react";
import api from "../../services/api";

function AdminReports() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get("/Admin/dashboard");
        setStats(response.data);
      } catch {
        setError("Unable to load platform reports.");
      }
    };

    fetchReports();
  }, []);

  if (error) return <p className="error-message">{error}</p>;
  if (!stats) return <h2>Loading reports...</h2>;

  const reports = [
    { title: "Total Users", value: stats.totalUsers, icon: Users },
    { title: "Total Events", value: stats.totalEvents, icon: CalendarDays },
    { title: "Published Events", value: stats.publishedEvents, icon: BarChart3 },
    { title: "Cancelled Events", value: stats.cancelledEvents, icon: CalendarDays },
    { title: "Total Bookings", value: stats.totalBookings, icon: Ticket },
    { title: "Confirmed Bookings", value: stats.confirmedBookings, icon: Ticket },
    { title: "Cancelled Bookings", value: stats.cancelledBookings, icon: Ticket },
    { title: "Waitlisted Bookings", value: stats.waitlistedBookings, icon: Users },
  ];

  return (
    <div className="dashboard-content">
      <h1>Platform Reports</h1>
      <p>Overview of Planora platform performance.</p>

      <div className="dashboard-cards">
        {reports.map((report) => {
          const Icon = report.icon;

          return (
            <div className="dashboard-card" key={report.title}>
              <Icon size={28} />
              <h3>{report.title}</h3>
              <h2>{report.value}</h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdminReports;
