import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { citasService, pacientesService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import { Users, Calendar, Clock, TrendingUp, MessageCircle, Loader2, AlertCircle } from 'lucide-react';

export default function DashboardPsicologo() {
  const { user } = useAuthStore();
  const [citasHoy, setCitasHoy] = useState([]);
  const [citasPendientes, setCitasPendientes] = useState([]);
  const [totalPacientes, setTotalPacientes] = useState(0);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const [citasRes, pacientesRes] = await Promise.all([
          citasService.getCitasPsicologo(),
          pacientesService.getPacientes(),
        ]);
        const citas = citasRes.data.citas || citasRes.data || [];
        const hoy = new Date().toISOString().split('T')[0];
        setCitasHoy(citas.filter(c => c.fecha === hoy));
        setCitasPendientes(citas.filter(c => c.estado === 'pendiente' || c.estado === 'confirmada'));
        setTotalPacientes((pacientesRes.data.pacientes || pacientesRes.data || []).length);
      } catch (error) {
        console.error('Error al cargar dashboard psicologo:', error);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const accesos = [
    { path: '/citas', label: 'Mis Citas', icono: Calendar, color: 'text-calm-primary', bg: 'bg-calm-primary/10' },
    { path: '/pacientes', label: 'Mis Pacientes', icono: Users, color: 'text-calm-accent', bg: 'bg-calm-accent/10' },
    { path: '/chat', label: 'Mensajes', icono: MessageCircle, color: 'text-calm-secondary', bg: 'bg-calm-secondary/10' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Hola, Dr. {user?.nombre?.split(' ')[0]}</h1>
        <p className="text-slate-500 dark:text-slate-400">Resumen de tu actividad profesional hoy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BentoCard>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-calm-primary/10">
              <Calendar className="w-6 h-6 text-calm-primary" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Citas hoy</p>
              <p className="text-3xl font-bold text-calm-primary">{citasHoy.length}</p>
            </div>
          </div>
        </BentoCard>

        <BentoCard>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-calm-accent/10">
              <Clock className="w-6 h-6 text-calm-accent" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Pendientes</p>
              <p className="text-3xl font-bold text-calm-accent">{citasPendientes.length}</p>
            </div>
          </div>
        </BentoCard>

        <BentoCard>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-calm-secondary/10">
              <Users className="w-6 h-6 text-calm-secondary" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total pacientes</p>
              <p className="text-3xl font-bold text-calm-secondary">{totalPacientes}</p>
            </div>
          </div>
        </BentoCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {accesos.map((a, i) => {
          const Icono = a.icono;
          return (
            <Link key={a.path} to={a.path}>
              <BentoCard delay={i * 0.05} className="group cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-lg font-semibold ${a.color}`}>{a.label}</p>
                    <p className="text-sm text-slate-500 mt-1">Ir al modulo</p>
                  </div>
                  <div className={`p-3 rounded-full ${a.bg}`}>
                    <Icono className={`w-6 h-6 ${a.color}`} />
                  </div>
                </div>
              </BentoCard>
            </Link>
          );
        })}
      </div>

      <BentoCard>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-calm-primary" />
          <h3 className="text-lg font-semibold">Citas de hoy</h3>
        </div>
        {cargando ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-calm-primary" />
          </div>
        ) : citasHoy.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No tienes citas programadas para hoy.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {citasHoy.map((cita, i) => (
              <div key={cita._id || i} className="flex items-center justify-between p-3 rounded-bento-sm bg-slate-50 dark:bg-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white font-bold text-sm">
                    {(cita.usuario?.nombre || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-100">{cita.usuario?.nombre || 'Paciente'}</p>
                    <p className="text-xs text-slate-500">{cita.usuario?.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-calm-primary">{cita.hora}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    cita.estado === 'confirmada' ? 'bg-calm-secondary/10 text-calm-secondary' : 'bg-yellow-500/10 text-yellow-500'
                  }`}>
                    {cita.estado}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </BentoCard>
    </div>
  );
}