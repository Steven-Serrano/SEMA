import { useState, useEffect } from 'react';
import { habitosService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import { TrendingUp, Calendar, Heart, Brain, Moon, Loader2 } from 'lucide-react';

export default function Seguimiento() {
  const { user } = useAuthStore();
  const [resumen, setResumen] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [mesSeleccionado, setMesSeleccionado] = useState(new Date().getMonth());

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await habitosService.getResumenMensual();
        setResumen(res.data);
      } catch (error) {
        console.error('Error al cargar seguimiento:', error);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  const emocionesData = resumen?.emociones || [
    { nombre: 'Muy bien', valor: 30, color: 'bg-green-500' },
    { nombre: 'Bien', valor: 40, color: 'bg-calm-secondary' },
    { nombre: 'Neutral', valor: 15, color: 'bg-yellow-500' },
    { nombre: 'Mal', valor: 10, color: 'bg-orange-500' },
    { nombre: 'Muy mal', valor: 5, color: 'bg-red-500' },
  ];

  const diasDelMes = new Date(new Date().getFullYear(), mesSeleccionado + 1, 0).getDate();
  const primerDia = new Date(new Date().getFullYear(), mesSeleccionado, 1).getDay();

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <TrendingUp className="text-calm-primary w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Seguimiento</h1>
          <p className="text-slate-500 dark:text-slate-400">Tu progreso a lo largo del tiempo.</p>
        </div>
      </div>

      {cargando ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-calm-primary" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <BentoCard>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-calm-primary/10">
                  <Brain className="w-6 h-6 text-calm-primary" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Meditaciones este mes</p>
                  <p className="text-2xl font-bold text-calm-primary">{resumen?.meditaciones || 0}</p>
                </div>
              </div>
            </BentoCard>

            <BentoCard>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-calm-accent/10">
                  <Heart className="w-6 h-6 text-calm-accent" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Entradas de diario</p>
                  <p className="text-2xl font-bold text-calm-accent">{resumen?.entradasDiario || 0}</p>
                </div>
              </div>
            </BentoCard>

            <BentoCard>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-calm-secondary/10">
                  <Moon className="w-6 h-6 text-calm-secondary" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Registros de Sueno</p>
                  <p className="text-2xl font-bold text-calm-secondary">{resumen?.registrosSueno || 0}</p>
                </div>
              </div>
            </BentoCard>

            <BentoCard>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-yellow-500/10">
                  <TrendingUp className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Promedio animo</p>
                  <p className="text-2xl font-bold text-yellow-500">{resumen?.promedioAnimo || 'Bien'}</p>
                </div>
              </div>
            </BentoCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BentoCard>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-calm-accent" />
                Distribucion de emociones
              </h3>
              <div className="space-y-3">
                {emocionesData.map((em, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-slate-300">{em.nombre}</span>
                      <span className="font-medium text-slate-800 dark:text-slate-100">{em.valor}%</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div className={`h-full ${em.color} rounded-full transition-all duration-500`} style={{ width: `${em.valor}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </BentoCard>

            <BentoCard>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-calm-primary" />
                  Calendario de actividad
                </h3>
                <select
                  value={mesSeleccionado}
                  onChange={(e) => setMesSeleccionado(parseInt(e.target.value))}
                  className="px-3 py-1.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-300 outline-none"
                >
                  {meses.map((m, i) => <option key={i} value={i}>{m}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((d, i) => (
                  <div key={i} className="text-center text-xs font-medium text-slate-500 py-2">{d}</div>
                ))}
                {Array.from({ length: primerDia }).map((_, i) => <div key={`empty-${i}`} />)}
                {Array.from({ length: diasDelMes }).map((_, i) => {
                  const dia = i + 1;
                  const tieneActividad = Math.random() > 0.5;
                  return (
                    <div
                      key={dia}
                      className={`aspect-square flex items-center justify-center rounded-lg text-xs font-medium ${
                        tieneActividad
                          ? 'bg-calm-primary/20 text-calm-primary'
                          : 'text-slate-400 dark:text-slate-600'
                      }`}
                    >
                      {dia}
                    </div>
                  );
                })}
              </div>
            </BentoCard>
          </div>
        </>
      )}
    </div>
  );
}