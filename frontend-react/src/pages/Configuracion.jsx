import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { Settings, Moon, Sun, Bell, Shield, Eye, Trash2, Check } from 'lucide-react';

export default function Configuracion() {
  const { user } = useAuthStore();
  const [tema, setTema] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sema-tema') || 'claro';
    }
    return 'claro';
  });
  const [notificacionesEmail, setNotificacionesEmail] = useState(true);
  const [notificacionesPush, setNotificacionesPush] = useState(true);
  const [perfilPublico, setPerfilPublico] = useState(true);
  const [guardado, setGuardado] = useState(false);

  const cambiarTema = (nuevoTema) => {
    setTema(nuevoTema);
    localStorage.setItem('sema-tema', nuevoTema);
    if (nuevoTema === 'oscuro') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleGuardar = () => {
    setGuardado(true);
    setTimeout(() => setGuardado(false), 2000);
  };

  const Toggle = ({ activado, onChange }) => (
    <button
      onClick={() => onChange(!activado)}
      className={`relative w-12 h-6 rounded-full transition-colors ${activado ? 'bg-calm-primary' : 'bg-slate-300 dark:bg-slate-700'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${activado ? 'translate-x-6' : ''}`} />
    </button>
  );

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Settings className="text-calm-primary w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Configuracion</h1>
          <p className="text-slate-500 dark:text-slate-400">Personaliza tu experiencia en SEMA.</p>
        </div>
      </div>

      <BentoCard>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Moon className="w-5 h-5 text-calm-primary" />
          Apariencia
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => cambiarTema('claro')}
            className={`p-4 rounded-bento-sm border-2 transition-all flex flex-col items-center gap-2 ${
              tema === 'claro' ? 'border-calm-primary bg-calm-primary/10' : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <Sun className="w-6 h-6 text-yellow-500" />
            <span className="text-sm font-medium">Claro</span>
          </button>
          <button
            onClick={() => cambiarTema('oscuro')}
            className={`p-4 rounded-bento-sm border-2 transition-all flex flex-col items-center gap-2 ${
              tema === 'oscuro' ? 'border-calm-primary bg-calm-primary/10' : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <Moon className="w-6 h-6 text-calm-primary" />
            <span className="text-sm font-medium">Oscuro</span>
          </button>
        </div>
      </BentoCard>

      <BentoCard>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Bell className="w-5 h-5 text-calm-accent" />
          Notificaciones
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800 dark:text-slate-100">Notificaciones por email</p>
              <p className="text-sm text-slate-500">Recibe recordatorios de citas y mensajes</p>
            </div>
            <Toggle activado={notificacionesEmail} onChange={setNotificacionesEmail} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800 dark:text-slate-100">Notificaciones push</p>
              <p className="text-sm text-slate-500">Alertas en tiempo real en el navegador</p>
            </div>
            <Toggle activado={notificacionesPush} onChange={setNotificacionesPush} />
          </div>
        </div>
      </BentoCard>

      <BentoCard>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-calm-secondary" />
          Privacidad
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-800 dark:text-slate-100">Perfil publico</p>
            <p className="text-sm text-slate-500">Otros usuarios pueden ver tu nombre en la comunidad</p>
          </div>
          <Toggle activado={perfilPublico} onChange={setPerfilPublico} />
        </div>
      </BentoCard>

      <BentoCard className="border-red-500/30">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-red-500">
          <Trash2 className="w-5 h-5" />
          Zona peligrosa
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          Eliminar tu cuenta es una accion permanente. Todos tus datos seran borrados.
        </p>
        <AuroraButton variant="danger">
          <Trash2 className="w-4 h-4" /> Eliminar mi cuenta
        </AuroraButton>
      </BentoCard>

      <div className="flex justify-end">
        <AuroraButton variant="primary" onClick={handleGuardar}>
          {guardado ? <Check className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
          {guardado ? 'Guardado' : 'Guardar cambios'}
        </AuroraButton>
      </div>
    </div>
  );
}