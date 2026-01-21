import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './layouts/DashboardLayout';
import OverviewPage from './pages/OverviewPage';
import CampaignsPage from './pages/CampaignsPage';
import SettingsPage from './pages/SettingsPage';
import TutoriaisPage from './pages/TutoriaisPage';
import SupportPage from './pages/SupportPage';
import SuggestionPage from './pages/SuggestionPage';
import RafflePublicPage from './pages/RafflePublicPage';
import PublicRafflesPage from './pages/PublicRafflesPage';
import { RaffleProvider } from './context/RaffleContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ServerStatusProvider } from './context/ServerStatusContext';
import CreateCampaignPage from './pages/CreateCampaignPage';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (!currentUser) {
    return <Navigate to="/entrar" replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  const handleNavigateToLogin = () => {
    // Navigation will be handled by router
  };

  return (
    <Routes>
      <Route path="/" element={<LandingPage onNavigateToLogin={handleNavigateToLogin} />} />
      <Route path="/entrar" element={<LoginPage />} />
      <Route path="/rifas" element={<PublicRafflesPage />} />
      <Route path="/rifa/:slug" element={<RafflePublicPage />} />
      
      {/* Protected Dashboard Routes */}
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<OverviewPage />} />
        <Route path="campanhas" element={<CampaignsPage />} />
        <Route path="campanhas/criar" element={<CreateCampaignPage />} />
        <Route path="configuracoes" element={<SettingsPage />} />
        <Route path="tutoriais" element={<TutoriaisPage />} />
        <Route path="suporte" element={<SupportPage />} />
        <Route path="sugestoes" element={<SuggestionPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <ServerStatusProvider>
          <RaffleProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </RaffleProvider>
        </ServerStatusProvider>
      </AuthProvider>
    </ToastProvider>
  );
}