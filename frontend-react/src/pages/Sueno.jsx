import { useState, useEffect } from 'react';
import { habitosService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { Moon, Sun, Loader2, Check, AlertTriangle } from 'lucide-react';

const MOTIVOS = ['Estres academico', 'Ansiedad', 'Pantallas antes de dormir', 'Ruido ambiental', 'Preocupaciones personales', 'Sin motivo aparente'];

const calcularCalidad = (horas) => {
  if (horas >= 7 && horas <= 9) return { etiqueta: 'Optima', color: 'text-calm-secondary', bg: 'bg-calm-secondary/10', icono: Check };
  if (horas >= 6 && horas < 7) return { etiqueta: 'Aceptable', color: 'text-yellow-500', bg: 'bg-yellow-500/10', icono: Sun };
  if (horas >= 5 && horas < 6) return { etiqueta: 'Insuficiente', color: 'text-orange-500', bg: 'bg-orange-500/10', icono: AlertTriangle };
  return { etiqueta: 'Critica', color: 'text-red-500', bg: 'bg-red-500/10', icono: AlertTriangle };
};

export default function Sueno() {
  const { user } = useAuthStore();
  const [horas, setHoras] = useState(7);
  const [motivo, setMotivo] = useState(MOTIVOS[0]);
  const [nota, setNota] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [yaRegistrado, setYaRegistrado] = useState(false);

  useEffect(() => {
    const verificar = async () => {
      try {
        const res = await habitosService.getSuenoHoy();
        const datos = res.data.suenos || res.data;
        if (datos && datos.length > 0) {
          const hoy = new Date().toISOString().split('T')[0];
          if (datos.some(d => d.fecha && d.fecha.startsWith(hoy))) setYaRegistrado(true);
        }
      } catch (error) {
        setYaRegistrado(false);
      }
    };
    verificar();
  }, []);

  const calidad = calcularCalidad(horas);
  const IconoCalidad = calidad.icono;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setGuardando(true);
      await habitosService.registrarSueno({
        horas,
        calidad: calidad.etiqueta,
        motivo: motivo === 'Sin motivo aparente' ? '' : motivo,
      });
      setYaRegistrado(true);
    } catch (error) {
      console.error('Error al registrar sueno:', error);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Moon className="text-calm-primary w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Registro de Sueño</h1>
          <p className="text-slate-500 dark:text-slate-400">Tu descanso es parte de tu bienestar, {user?.nombre?.split(' ')[0]}.</p>
        </div>
      </div>

      {yaRegistrado && (
        <BentoCard className="border-calm-secondary/40 bg-calm-secondary/5">
          <div className="flex items-center gap-3">
            <Check className="w-6 h-6 text-calm-secondary" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Ya registraste tu sueño hoy.</p>
          </div>
        </BentoCard>
      )}

      <BentoCard>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-slate-600 dark:text-slate-300">Horas dormidas</label>
              <span className="text-3xl font-bold text-calm-primary tabular-nums">{horas} h</span>
            </div>
            <input
              type="range" min="1" max="12" step="0.5" value={horas}
              onChange={(e) => setHoras(parseFloat(e.target.value))}
              disabled={yaRegistrado}
              className="w-full h-3 rounded-full appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-calm-primary disabled:opacity-50"
            />
            <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500 mt-2">
              <span>1h</span><span>6h</span><span>12h</span>
            </div>
          </div>

          <div className={`flex items-center justify-between p-4 rounded-bento-sm ${calidad.bg}`}>
            <div className="flex items-center gap-3">
              <IconoCalidad className={`w-6 h-6 ${calidad.color}`} />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Calidad calculada automaticamente</p>
                <p className={`text-lg font-bold ${calidad.color}`}>{calidad.etiqueta}</p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Motivo principal</label>
            <div className="flex flex-wrap gap-2">
              {MOTIVOS.map((m) => (
                <button key={m} type="button" onClick={() => setMotivo(m)} disabled={yaRegistrado}
                  className={`px-4 py-2 rounded-bento-sm text-sm transition-all duration-200 disabled:opacity-50 ${
                    motivo === m ? 'bg-calm-primary text-white font-medium' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >{m}</button>
              ))}
            </div>
          </div>

          {!yaRegistrado && (
            <div className="flex justify-end">
              <AuroraButton variant="primary" type="submit" disabled={guardando}>
                {guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Moon className="w-4 h-4" />}
                {guardando ? 'Guardando' : 'Registrar sueño'}
              </AuroraButton>
            </div>
          )}
        </form>
      </BentoCard>
    </div>
  );
}