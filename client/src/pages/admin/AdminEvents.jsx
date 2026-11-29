
import { useEffect, useState } from "react";
import { CalendarDays, MapPin, RefreshCw } from "lucide-react";
import api from "../../services/api";

function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/Events");
      setEvents(response.data);
    } catch {
      setError("Unable to load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="dashboard-content">
      <h1>Event Management</h1>
      <p>Monitor published events across the Planora platform.</p>

      <button className="login-button" onClick={fetchEvents}>
        <RefreshCw size={16} /> Refresh Events
      </button>

      {loading && <p>Loading events...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <div className="dashboard-cards">
          {events.length === 0 ? (
            <p>No published events found.</p>
          ) : (
            events.map((event) => (
              <div className="dashboard-card" key={event.id}>
                <CalendarDays size={26} />
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <p><MapPin size={16} /> {event.venue}</p>
                <p>Capacity: {event.capacity}</p>
                <p>Available Seats: {event.availableSeats}</p>
                <p>Ticket Price: ₹{event.ticketPrice}</p>
                <p>Status: {event.status}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default AdminEvents;
