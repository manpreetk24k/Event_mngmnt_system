import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/dashboard/Dashboard';
import MyEvents from './pages/dashboard/MyEvents';
import CreateEvent from './pages/dashboard/CreateEvent';
import EditEvent from './pages/dashboard/EditEvent';
import EventRegistrations from './pages/dashboard/EventRegistrations';
import MyRegistrations from './pages/dashboard/MyRegistrations';
import Notifications from './pages/dashboard/Notifications';
import Profile from './pages/dashboard/Profile';
import Spinner from './components/Spinner';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <Spinner fullScreen />;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function OrganizerRoute({ children }) {
  const { isOrganizer, loading } = useAuth();
  if (loading) return <Spinner fullScreen />;
  return isOrganizer ? children : <Navigate to="/dashboard" replace />;
}

function GuestRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <Spinner fullScreen />;
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetail />} />
      </Route>

      <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
      <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
      <Route path="/reset-password" element={<GuestRoute><ResetPassword /></GuestRoute>} />

      <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="my-events" element={<OrganizerRoute><MyEvents /></OrganizerRoute>} />
        <Route path="create-event" element={<OrganizerRoute><CreateEvent /></OrganizerRoute>} />
        <Route path="edit-event/:id" element={<OrganizerRoute><EditEvent /></OrganizerRoute>} />
        <Route path="event/:id/registrations" element={<OrganizerRoute><EventRegistrations /></OrganizerRoute>} />
        <Route path="my-registrations" element={<MyRegistrations />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
