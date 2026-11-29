
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import ParticipantDashboard from "./pages/participant/ParticipantDashboard";
import ExploreEvents from "./pages/participant/ExploreEvents";
import MyBookings from "./pages/participant/MyBookings";

import OrganiserDashboard from "./pages/organiser/OrganiserDashboard";
import CreateEvent from "./pages/organiser/CreateEvent";
import MyEvents from "./pages/organiser/MyEvents";

import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";
import AdminEvents from "./pages/admin/AdminEvents";
import AdminReports from "./pages/admin/AdminReports";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Participant Routes */}
<Route
  path="/participant"
  element={
    <ProtectedRoute allowedRoles={["Participant"]}>
      <ParticipantDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/participant/events"
  element={
    <ProtectedRoute allowedRoles={["Participant"]}>
      <ExploreEvents />
    </ProtectedRoute>
  }
/>

<Route
  path="/participant/bookings"
  element={
    <ProtectedRoute allowedRoles={["Participant"]}>
      <MyBookings />
    </ProtectedRoute>
  }
/>

{/* Organiser Routes */}
<Route
  path="/organiser"
  element={
    <ProtectedRoute allowedRoles={["EventOrganiser"]}>
      <OrganiserDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/organiser/create-event"
  element={
    <ProtectedRoute allowedRoles={["EventOrganiser"]}>
      <CreateEvent />
    </ProtectedRoute>
  }
/>

<Route
  path="/organiser/my-events"
  element={
    <ProtectedRoute allowedRoles={["EventOrganiser"]}>
      <MyEvents />
    </ProtectedRoute>
  }
/>

{/* Admin Routes */}
<Route
  path="/admin"
  element={
    <ProtectedRoute allowedRoles={["SuperAdmin"]}>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/users"
  element={
    <ProtectedRoute allowedRoles={["SuperAdmin"]}>
      <UserManagement />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/events"
  element={
    <ProtectedRoute allowedRoles={["SuperAdmin"]}>
      <AdminEvents />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/reports"
  element={
    <ProtectedRoute allowedRoles={["SuperAdmin"]}>
      <AdminReports />
    </ProtectedRoute>
  }
/>


      </Routes>
    </BrowserRouter>
  );
}

export default App;
