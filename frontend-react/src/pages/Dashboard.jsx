import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { habitosService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import TermometroAnimo from '../components/TermometroAnimo';
import { Heart, Brain, Calendar, TrendingUp, Moon, ArrowRight, Loader2 } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuthStore();
  const [resumen, setResumen] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await habitosService.getResumenMensual();
        setResumen(res.data);
      } catch (error) {
        console.error('Error al cargar resumen:', error);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const accesos = [
    { path: '/meditacion', label: 'Meditar', icono: Brain, color: 'text-calm-secondary', bg: 'bg-calm-secondary/10' },
    { path: '/diario', label: 'Diario', icono: Heart, color: 'text-calm-accent', bg: 'bg-calm-accent/10' },
    { path: '/sueno', label: 'Sueño', icono: Moon, color: 'text-calm-primary', bg: 'bg-calm-primary/10' },
    { path: '/citas', label: 'Citas', icono: Calendar, color: 'text-calm-primary', bg: 'bg-calm-primary/10' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Hola, {user?.nombre?.split(' ')[0] || 'de nuevo'}</h1>
        <p className="text-slate-500 dark:text-slate-400">Este es el resumen de tu bienestar.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {accesos.map((a, i) => {
              const Icono = a.icono;
              return (
                <Link key={a.path} to={a.path}>
                  <BentoCard delay={i * 0.05} className="group cursor-pointer h-full">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-lg font-semibold ${a.color}`}>{a.label}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Ir al modulo</p>
                      </div>
                      <div className={`p-3 rounded-full ${a.bg}`}>
                        <Icono className={`w-6 h-6 ${a.color}`} />
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 mt-4 group-hover:translate-x-1 transition-transform" />
                  </BentoCard>
                </Link>
              );
            })}
          </div>
        </div>

        <TermometroAnimo compacto={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BentoCard>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-calm-primary" />
            <h3 className="text-lg font-semibold">Resumen mensual</h3>
          </div>
          {cargando ? (
            <div className="flex justify-center py-6">
              <Loader2 className="w-6 h-6 animate-spin text-calm-primary" />
            </div>
          ) : resumen ? (
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 rounded-bento-sm bg-slate-50 dark:bg-slate-800">
                <p className="text-2xl font-bold text-calm-primary">{resumen.meditaciones ?? 0}</p>
                <p className="text-xs text-slate-500 mt-1">Meditaciones</p>
              </div>
              <div className="p-3 rounded-bento-sm bg-slate-50 dark:bg-slate-800">
                <p className="text-2xl font-bold text-calm-accent">{resumen.diario ?? resumen.entradasDiario ?? 0}</p>
                <p className="text-xs text-slate-500 mt-1">Entradas</p>
              </div>
              <div className="p-3 rounded-bento-sm bg-slate-50 dark:bg-slate-800">
                <p className="text-2xl font-bold text-calm-secondary">{resumen.sueno ?? resumen.registrosSueno ?? 0}</p>
                <p className="text-xs text-slate-500 mt-1">Sueños</p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Sin datos este mes aun.</p>
          )}
        </BentoCard>

        <BentoCard>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-calm-primary" />
            <h3 className="text-lg font-semibold">Proxima cita</h3>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Aqui se mostrara tu proxima cita con un psicologo cuando la agendes desde el modulo de Citas.
          </p>
        </BentoCard>
      </div>
    </div>
  );
}