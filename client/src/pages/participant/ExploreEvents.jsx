
import { useEffect, useState } from "react";
import { CalendarDays, MapPin, Ticket } from "lucide-react";
import api from "../../services/api";

function ExploreEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingId, setBookingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/Events");
        setEvents(response.data);
      } catch {
        setError("Unable to load events. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleBooking = async (eventId) => {
    setBookingId(eventId);
    setMessage("");
    setError("");

    try {
      const response = await api.post("/Bookings", { eventId });

      setMessage(
        `Booking successful! Reference: ${response.data.bookingReference}`
      );

      const updatedEvents = await api.get("/Events");
      setEvents(updatedEvents.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Booking failed. Please try again."
      );
    } finally {
      setBookingId(null);
    }
  };

  if (loading) return <h2>Loading events...</h2>;

  return (
    <div className="dashboard-content">
      <h1>Explore Events</h1>
      <p>Discover and register for exciting upcoming events.</p>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="dashboard-cards">
        {events.length === 0 ? (
          <p>No published events available right now.</p>
        ) : (
          events.map((event) => (
            <div className="dashboard-card" key={event.id}>
              <CalendarDays size={26} />
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <p><MapPin size={16} /> {event.venue}</p>
              <p>Available seats: {event.availableSeats}</p>
              <p><Ticket size={16} /> ₹{event.ticketPrice}</p>

              <button
                className="login-button"
                disabled={bookingId !== null}
                onClick={() => handleBooking(event.id)}
              >
                {bookingId === event.id
                  ? "Booking..."
                  : "Book Event"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ExploreEvents;
