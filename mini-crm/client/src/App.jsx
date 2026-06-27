import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Sidebar from './components/common/Sidebar';

import LoginPage       from './pages/LoginPage';
import DashboardPage   from './pages/DashboardPage';
import LeadsListPage   from './pages/LeadsListPage';
import LeadDetailPage  from './pages/LeadDetailPage';
import AddLeadPage     from './pages/AddLeadPage';
import EditLeadPage    from './pages/EditLeadPage';
import NotFoundPage    from './pages/NotFoundPage';

// Layout wrapper that shows sidebar for authenticated views
const AppLayout = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return children;
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main">
        {children}
      </main>
    </div>
  );
};

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <AppLayout>
      <Routes>
        {/* Public */}
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />}
        />

        {/* Protected */}
        <Route path="/" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />

        <Route path="/leads" element={
          <ProtectedRoute><LeadsListPage /></ProtectedRoute>
        } />

        <Route path="/leads/new" element={
          <ProtectedRoute><AddLeadPage /></ProtectedRoute>
        } />

        <Route path="/leads/:id" element={
          <ProtectedRoute><LeadDetailPage /></ProtectedRoute>
        } />

        <Route path="/leads/:id/edit" element={
          <ProtectedRoute><EditLeadPage /></ProtectedRoute>
        } />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AppLayout>
  );
};

const App = () => (
  <AuthProvider>
    <AppRoutes />
  </AuthProvider>
);

export default App;
