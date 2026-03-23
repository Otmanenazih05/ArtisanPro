import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Pages
import Landing from '../pages/Landing';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ArtisanDashboard from '../pages/dashboard/ArtisanDashboard';
import ClientDashboard from '../pages/dashboard/ClientDashboard';
import AdminDashboard from '../pages/admin/AdminDashboard';
import Profile from '../pages/profile/Profile';
import ProjectsList from '../pages/projects/ProjectsList';
import CreateProject from '../pages/projects/CreateProject';
import ProjectDetail from '../pages/projects/ProjectDetail';
import StageManager from '../pages/projects/StageManager';
import Marketplace from '../pages/marketplace/Marketplace';
import PublishTool from '../pages/marketplace/PublishTool';
import MyListings from '../pages/marketplace/MyListings';
import ToolDetail from '../pages/marketplace/ToolDetail';
import CreditList from '../pages/credits/CreditList';
import RegisterCredit from '../pages/credits/RegisterCredit';
import CreditDetail from '../pages/credits/CreditDetail';
import Messaging from '../pages/messaging/Messaging';
import Notifications from '../pages/notifications/Notifications';
import ArtisanValidation from '../pages/admin/ArtisanValidation';

// DashboardRouter — reads role from Redux, renders correct dashboard
function DashboardRouter() {
  const userRole = useSelector((state) => state.auth.userRole);

  if (userRole === 'artisan') return <ArtisanDashboard />;
  if (userRole === 'client') return <ClientDashboard />;
  if (userRole === 'admin') return <AdminDashboard />;

  return (
    <div className="flex items-center justify-center min-h-screen bg-bg">
      <div className="text-center p-8">
        <p className="text-text-secondary text-body">
          Veuillez vous connecter pour accéder au tableau de bord.
        </p>
      </div>
    </div>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard (role-based) */}
        <Route path="/dashboard" element={<DashboardRouter />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

        {/* Projects — specific before dynamic; in React Router v6 routes are exact by default */}
        <Route path="/projects" element={<ProjectsList />} />
        <Route path="/projects/create" element={<CreateProject />} />
        <Route path="/projects/:id/stages" element={<StageManager />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />

        {/* Marketplace — specific before dynamic */}
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/marketplace/publish" element={<PublishTool />} />
        <Route path="/marketplace/my-listings" element={<MyListings />} />
        <Route path="/marketplace/:id" element={<ToolDetail />} />

        {/* Credits — specific before dynamic */}
        <Route path="/credits" element={<CreditList />} />
        <Route path="/credits/create" element={<RegisterCredit />} />
        <Route path="/credits/:id" element={<CreditDetail />} />

        {/* Messaging & Notifications */}
        <Route path="/messages" element={<Messaging />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/validations" element={<ArtisanValidation />} />
      </Routes>
    </BrowserRouter>
  );
}
