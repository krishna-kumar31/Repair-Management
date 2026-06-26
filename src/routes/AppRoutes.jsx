import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import DashboardPage from '../pages/DashboardPage.jsx';
import RepairsPage from '../pages/RepairsPage.jsx';
import RepairDetailsPage from '../pages/RepairDetailsPage.jsx';
import CustomersPage from '../pages/CustomersPage.jsx';
import SettingsPage from '../pages/SettingsPage.jsx';
import ReportsPage from '../pages/ReportsPage.jsx';
import StatusTrackingPage from '../pages/StatusTrackingPage.jsx';
import Layout from '../layouts/Layout.jsx';

const ProtectedRoute = ({ children }) => {
  const { auth } = useAppContext();
  return auth.isAuthenticated ? children : <Navigate to="/login" replace />;
};

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/track" element={<StatusTrackingPage />} />
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<DashboardPage />} />
        <Route path="repairs" element={<RepairsPage />} />
        <Route path="repairs/:id" element={<RepairDetailsPage />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
