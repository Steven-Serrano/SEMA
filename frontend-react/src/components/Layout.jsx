import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Menu, X, Sun, Moon, LogOut, Home, Heart, Calendar, Users, Brain, Settings, MessageCircle, TrendingUp, User, Bell, Shield, ChevronDown, ChevronRight } from 'lucide-react';
import AuroraButton from './ui/AuroraButton';
import BotonSOS from './BotonSOS';
import Notificaciones from './Notificaciones';
import Logo from './Logo';

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [seccionesAbiertas, setSeccionesAbiertas] = useState({
    bienestar: true,
    social: false,
    cuenta: false,
  });
  const { user, role, logout, isAdmin } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleLogoClick = () => {
    const nuevosClicks = logoClicks + 1;
    setLogoClicks(nuevosClicks);
    if (nuevosClicks >= 3) {
      setLogoClicks(0);
      navigate('/login-admin');
    }
    setTimeout(() => setLogoClicks(0), 1500);
  };

  const toggleSeccion = (key) => {
    setSeccionesAbiertas(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const secciones = [
    {
      key: 'bienestar',
      titulo: 'Bienestar',
      items: [
        { path: '/dashboard', label: 'Inicio', icono: Home, roles: ['usuario', 'estudiante', 'psicologo'] },
        { path: '/dashboard-psicologo', label: 'Mi Consulta', icono: Shield, roles: ['psicologo'] },
        { path: '/meditacion', label: 'Meditacion', icono: Brain, roles: ['usuario', 'estudiante'] },
        { path: '/diario', label: 'Diario', icono: Heart, roles: ['usuario', 'estudiante'] },
        { path: '/sueno', label: 'Sueño', icono: Moon, roles: ['usuario', 'estudiante'] },
        { path: '/termometro', label: 'Animo', icono: TrendingUp, roles: ['usuario', 'estudiante'] },
        { path: '/seguimiento', label: 'Seguimiento', icono: TrendingUp, roles: ['usuario', 'estudiante'] },
      ],
    },
    {
      key: 'social',
      titulo: 'Social',
      items: [
        { path: '/psicologos', label: 'Psicologos', icono: Users, roles: ['usuario', 'estudiante'] },
        { path: '/pacientes', label: 'Mis Pacientes', icono: Users, roles: ['psicologo'] },
        { path: '/citas', label: 'Citas', icono: Calendar, roles: ['usuario', 'estudiante', 'psicologo'] },
        { path: '/chat', label: 'Mensajes', icono: MessageCircle, roles: ['usuario', 'estudiante', 'psicologo'] },
        { path: '/comunidad', label: 'Comunidad', icono: Users, roles: ['usuario', 'estudiante', 'psicologo'] },
      ],
    },
    {
      key: 'cuenta',
      titulo: 'Cuenta',
      items: [
        { path: '/perfil', label: 'Mi Perfil', icono: User, roles: ['usuario', 'estudiante', 'psicologo', 'admin', 'superadmin'] },
        { path: '/configuracion', label: 'Configuracion', icono: Settings, roles: ['usuario', 'estudiante', 'psicologo', 'admin', 'superadmin'] },
        { path: '/admin', label: 'Administracion', icono: Shield, roles: ['admin', 'superadmin'] },
      ],
    },
  ];

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-calm-bg dark:bg-calm-dark transition-colors duration-300 flex">
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-calm-surface dark:bg-calm-surfaceDark border-r border-slate-200 dark:border-slate-700 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-center justify-between h-16 px-6 border-b border-slate-200 dark:border-slate-700">
            <button onClick={handleLogoClick} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Logo size={36} />
              <span className="text-xl font-bold bg-gradient-to-r from-calm-primary to-calm-accent bg-clip-text text-transparent">SEMA</span>
            </button>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-500"><X size={24} /></button>
          </div>

          <nav className="p-3 space-y-1 max-h-[calc(100vh-14rem)] overflow-y-auto">
            {secciones.map(seccion => {
              const itemsFiltrados = seccion.items.filter(item => item.roles.includes(role));
              if (itemsFiltrados.length === 0) return null;

              const estaAbierta = seccionesAbiertas[seccion.key];

              return (
                <div key={seccion.key} className="mb-2">
                  <button
                    onClick={() => toggleSeccion(seccion.key)}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                  >
                    <span>{seccion.titulo}</span>
                    {estaAbierta ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </button>

                  {estaAbierta && (
                    <div className="space-y-0.5 mt-1">
                      {itemsFiltrados.map((item) => {
                        const isActive = location.pathname === item.path;
                        const Icono = item.icono;
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setSidebarOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2 rounded-bento-sm transition-all duration-200 ${
                              isActive
                                ? 'bg-calm-primary/10 text-calm-primary font-medium'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <Icono size={16} />
                            <span className="text-sm">{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="absolute bottom-0 w-full p-4 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-3 px-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                {user?.nombre?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{user?.nombre || 'Usuario'}</p>
                <p className="text-xs text-slate-500 capitalize">{role}</p>
              </div>
            </div>
            <AuroraButton variant="danger" className="w-full text-sm py-2" onClick={handleLogout}>
              <LogOut size={16} /> Cerrar sesion
            </AuroraButton>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="h-16 bg-calm-surface/80 dark:bg-calm-surfaceDark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 lg:px-8">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-slate-600 dark:text-slate-300">
              <Menu size={24} />
            </button>
            <div className="flex-1"></div>
            <div className="flex items-center gap-2">
              <Notificaciones />
              <button onClick={() => setDark(!dark)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors">
                {dark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-4 lg:p-8">
            {children}
          </main>
        </div>

        {!isAdmin && (role === 'usuario' || role === 'estudiante') && <BotonSOS />}
      </div>
    </div>
  );
}