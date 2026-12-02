import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Dashboard from "./Dashboard.jsx";
import AccessPages from "./pages/AccessPages.jsx";
import RoleDashboards from "./pages/RoleDashboards.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import Seguimiento from "./pages/Seguimiento.jsx";
import Citas from "./pages/Citas.jsx";
import Perfil from "./pages/Perfil.jsx";
import Diario from "./pages/Diario.jsx";
import Meditacion from "./pages/Meditacion.jsx";
import Sueno from "./pages/Sueno.jsx";
import Comunidad from "./pages/Comunidad.jsx";
import Psicologos from "./pages/Psicologos.jsx";
import { obtenerToken, obtenerUsuario } from "./services/auth";

const rolesAdmin = ["administrador_sena", "super_administrador"];

function destinoPorRol(rol) {
  if (rol === "psicologo") return "/dashboard-psicologo";
  if (rolesAdmin.includes(rol)) return "/dashboard-admin";
  if (rol === "usuario") return "/dashboard";
  return "/login";
}

function RutaProtegida({ roles, children }) {
  const location = useLocation();
  const token = obtenerToken();
  const usuario = obtenerUsuario();
  const rol = usuario?.rol || usuario?.tipo;

  if (!token || !usuario || !rol) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!roles.includes(rol)) {
    return <Navigate to={destinoPorRol(rol)} replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<AccessPages />} />
        <Route path="/registro" element={<AccessPages />} />
        <Route path="/recuperar" element={<AccessPages />} />
        <Route path="/login-admin" element={<AdminLogin />} />

        {/* Panel y herramientas del aprendiz */}
        <Route path="/dashboard" element={
          <RutaProtegida roles={["usuario"]}>
            <Dashboard />
          </RutaProtegida>
        } />
        <Route path="/sueno" element={
          <RutaProtegida roles={["usuario"]}>
            <Sueno />
          </RutaProtegida>
        } />        <Route path="/meditacion" element={
          <RutaProtegida roles={["usuario"]}>
            <Meditacion />
          </RutaProtegida>
        } />        <Route path="/seguimiento" element={
          <RutaProtegida roles={["usuario"]}>
            <Seguimiento />
          </RutaProtegida>
        } />
        <Route path="/citas" element={
          <RutaProtegida roles={["usuario"]}>
            <Citas />
          </RutaProtegida>
        } />
        <Route path="/perfil" element={
          <RutaProtegida roles={["usuario"]}>
            <Perfil />
          </RutaProtegida>
        } />
        <Route path="/diario" element={
          <RutaProtegida roles={["usuario"]}>
            <Diario />
          </RutaProtegida>
        } />
        <Route path="/comunidad" element={
          <RutaProtegida roles={["usuario"]}>
            <Comunidad />
          </RutaProtegida>
        } />
        <Route path="/psicologos" element={
          <RutaProtegida roles={["usuario"]}>
            <Psicologos />
          </RutaProtegida>
        } />

        {/* Panel del psicólogo */}
        <Route path="/dashboard-psicologo" element={
          <RutaProtegida roles={["psicologo"]}>
            <RoleDashboards role="psychologist" />
          </RutaProtegida>
        } />
        <Route path="/pacientes" element={
          <RutaProtegida roles={["psicologo"]}>
            <RoleDashboards role="psychologist" />
          </RutaProtegida>
        } />
        <Route path="/citas-psicologo" element={
          <RutaProtegida roles={["psicologo"]}>
            <RoleDashboards role="psychologist" />
          </RutaProtegida>
        } />
        <Route path="/chat" element={
          <RutaProtegida roles={["psicologo"]}>
            <RoleDashboards role="psychologist" />
          </RutaProtegida>
        } />

        {/* Panel de administración */}
        <Route path="/dashboard-admin" element={
          <RutaProtegida roles={rolesAdmin}>
            <RoleDashboards role="admin" />
          </RutaProtegida>
        } />
        <Route path="/gestion-psicologos" element={
          <RutaProtegida roles={rolesAdmin}>
            <RoleDashboards role="admin" />
          </RutaProtegida>
        } />
        <Route path="/gestion-aprendices" element={
          <RutaProtegida roles={rolesAdmin}>
            <RoleDashboards role="admin" />
          </RutaProtegida>
        } />
        <Route path="/gestion-administradores" element={
          <RutaProtegida roles={["super_administrador"]}>
            <RoleDashboards role="admin" />
          </RutaProtegida>
        } />

        {/* Ruta no encontrada */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


