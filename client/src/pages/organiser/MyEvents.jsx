
import { useEffect, useState } from "react";
import { CalendarDays, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function MyEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/Events");
        setEvents(response.data);
      } catch {
        setError("Unable to load events.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <h2>Loading events...</h2>;

  return (
    <div className="dashboard-content">
      <h1>My Events</h1>
      <p>Manage and monitor your published events.</p>

      {error && <p className="error-message">{error}</p>}

      <button
        className="login-button"
        onClick={() => navigate("/organiser/create-event")}
      >
        Create New Event
      </button>

      <div className="dashboard-cards">
        {events.length === 0 ? (
          <p>No published events available.</p>
        ) : (
          events.map((event) => (
            <div className="dashboard-card" key={event.id}>
              <CalendarDays size={26} />
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <p><MapPin size={16} /> {event.venue}</p>
              <p>Capacity: {event.capacity}</p>
              <p>Available Seats: {event.availableSeats}</p>
              <p>Status: {event.status}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyEvents;
