
import { useEffect, useState } from "react";
import { Ticket, CalendarDays } from "lucide-react";
import api from "../../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      const response = await api.get("/Bookings/my-bookings");
      setBookings(response.data);
    } catch {
      setError("Unable to load your bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      await api.patch(`/Bookings/${bookingId}/cancel`);
      await fetchBookings();
    } catch {
      setError("Unable to cancel this booking.");
    }
  };

  if (loading) return <h2>Loading your bookings...</h2>;

  return (
    <div className="dashboard-content">
      <h1>My Bookings</h1>
      <p>View and manage your event registrations.</p>

      {error && <p className="error-message">{error}</p>}

      <div className="dashboard-cards">
        {bookings.length === 0 ? (
          <p>You haven't booked any events yet.</p>
        ) : (
          bookings.map((booking) => (
            <div className="dashboard-card" key={booking.id}>
              <Ticket size={26} />
              <h3>{booking.eventTitle}</h3>

              <p>Booking Reference: {booking.bookingReference}</p>
              <p>
                <CalendarDays size={16} />{" "}
                {new Date(booking.bookingDate).toLocaleDateString()}
              </p>

              <p>
                Status: <strong>{booking.status}</strong>
              </p>

              {booking.status === 0 && (
                <button
                  className="cancel-button"
                  onClick={() => handleCancel(booking.id)}
                >
                  Cancel Booking
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyBookings;
