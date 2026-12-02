import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import LoginAdmin from './pages/LoginAdmin';
import Register from './pages/Register';
import Recuperar from './pages/Recuperar';
import Dashboard from './pages/Dashboard';
import DashboardPsicologo from './pages/DashboardPsicologo';
import Diario from './pages/Diario';
import Meditacion from './pages/Meditacion';
import Sueno from './pages/Sueno';
import Seguimiento from './pages/Seguimiento';
import Termometro from './pages/Termometro';
import Psicologos from './pages/Psicologos';
import Pacientes from './pages/Pacientes';
import Citas from './pages/Citas';
import Chat from './pages/Chat';
import Comunidad from './pages/Comunidad';
import Perfil from './pages/Perfil';
import Configuracion from './pages/Configuracion';
import Admin from './pages/Admin';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, role, isAdmin } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(role)) {
    if (isAdmin) return <Navigate to="/admin" replace />;
    if (role === 'psicologo') return <Navigate to="/dashboard-psicologo" replace />;
    return <Navigate to="/dashboard" replace />;
  }
  return <Layout>{children}</Layout>;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-admin" element={<LoginAdmin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/recuperar" element={<Recuperar />} />
        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['usuario', 'estudiante']}><Dashboard /></ProtectedRoute>} />
        <Route path="/dashboard-psicologo" element={<ProtectedRoute allowedRoles={['psicologo']}><DashboardPsicologo /></ProtectedRoute>} />
        <Route path="/diario" element={<ProtectedRoute allowedRoles={['usuario', 'estudiante']}><Diario /></ProtectedRoute>} />
        <Route path="/meditacion" element={<ProtectedRoute allowedRoles={['usuario', 'estudiante']}><Meditacion /></ProtectedRoute>} />
        <Route path="/sueno" element={<ProtectedRoute allowedRoles={['usuario', 'estudiante']}><Sueno /></ProtectedRoute>} />
        <Route path="/termometro" element={<ProtectedRoute allowedRoles={['usuario', 'estudiante']}><Termometro /></ProtectedRoute>} />
        <Route path="/seguimiento" element={<ProtectedRoute allowedRoles={['usuario', 'estudiante']}><Seguimiento /></ProtectedRoute>} />
        <Route path="/psicologos" element={<ProtectedRoute allowedRoles={['usuario', 'estudiante']}><Psicologos /></ProtectedRoute>} />
        <Route path="/pacientes" element={<ProtectedRoute allowedRoles={['psicologo']}><Pacientes /></ProtectedRoute>} />
        <Route path="/citas" element={<ProtectedRoute><Citas /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/comunidad" element={<ProtectedRoute><Comunidad /></ProtectedRoute>} />
        <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
        <Route path="/configuracion" element={<ProtectedRoute><Configuracion /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin', 'superadmin']}><Admin /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;