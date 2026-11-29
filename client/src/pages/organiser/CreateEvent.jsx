import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function CreateEvent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    venue: "",
    startDate: "",
    endDate: "",
    capacity: "",
    ticketPrice: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/Events", {
        ...form,
        capacity: Number(form.capacity),
        ticketPrice: Number(form.ticketPrice),
      });

      const eventId = response.data.id;

      const publish = window.confirm(
        "Event created successfully as Draft. Would you like to publish it now?",
      );

      if (publish) {
        await api.patch(`/Events/${eventId}/publish`);
        alert("Event published successfully!");
      } else {
        alert("Event saved as Draft.");
      }

      navigate("/organiser");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create event. Please check your details.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-content">
      <h1>Create New Event</h1>
      <p>Fill in the details to create your event.</p>

      <div className="event-form-card">
        <form onSubmit={handleSubmit}>
          <label>Event Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          />

          <label>Venue</label>
          <input
            name="venue"
            value={form.venue}
            onChange={handleChange}
            required
          />

          <label>Start Date and Time</label>
          <input
            type="datetime-local"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            required
          />

          <label>End Date and Time</label>
          <input
            type="datetime-local"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            required
          />

          <label>Capacity</label>
          <input
            type="number"
            name="capacity"
            min="1"
            value={form.capacity}
            onChange={handleChange}
            required
          />

          <label>Ticket Price (₹)</label>
          <input
            type="number"
            name="ticketPrice"
            min="0"
            step="0.01"
            value={form.ticketPrice}
            onChange={handleChange}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button className="login-button" disabled={loading}>
            {loading ? "Creating..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateEvent;
