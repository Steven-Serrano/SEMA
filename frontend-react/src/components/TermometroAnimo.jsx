import { useState } from 'react';
import { habitosService } from '../services/api';
import BentoCard from './ui/BentoCard';
import AuroraButton from './ui/AuroraButton';
import { Thermometer, Loader2, Check } from 'lucide-react';

const NIVELES = [
  { valor: 5, etiqueta: 'Excelente', color: 'from-calm-secondary to-green-400', texto: 'text-calm-secondary', bg: 'bg-calm-secondary/20' },
  { valor: 4, etiqueta: 'Bien', color: 'from-calm-primary to-indigo-400', texto: 'text-calm-primary', bg: 'bg-calm-primary/20' },
  { valor: 3, etiqueta: 'Neutral', color: 'from-yellow-400 to-yellow-500', texto: 'text-yellow-500', bg: 'bg-yellow-500/20' },
  { valor: 2, etiqueta: 'Mal', color: 'from-orange-400 to-orange-500', texto: 'text-orange-500', bg: 'bg-orange-500/20' },
  { valor: 1, etiqueta: 'Muy mal', color: 'from-red-400 to-red-600', texto: 'text-red-500', bg: 'bg-red-500/20' },
];

export default function TermometroAnimo({ compacto = false }) {
  const [nivel, setNivel] = useState(3);
  const [guardando, setGuardando] = useState(false);
  const [guardado, setGuardado] = useState(false);

  const nivelActual = NIVELES.find(n => n.valor === nivel) || NIVELES[2];

  const guardar = async () => {
    try {
      setGuardando(true);
      await habitosService.registrarEstadoEmocional({
        estado: nivelActual.etiqueta,
        descripcion: `Registrado desde la app: ${nivelActual.etiqueta}`,
      });
      setGuardado(true);
      setTimeout(() => setGuardado(false), 2000);
    } catch (error) {
      console.error('Error al registrar animo:', error);
    } finally {
      setGuardando(false);
    }
  };

  if (compacto) {
    return (
      <BentoCard>
        <div className="flex items-center gap-3 mb-3">
          <Thermometer className={`w-5 h-5 ${nivelActual.texto}`} />
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">Como te sientes hoy?</h3>
        </div>
        <div className="space-y-2">
          {NIVELES.map((n) => (
            <button key={n.valor} onClick={() => setNivel(n.valor)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-bento-sm transition-all ${
                nivel === n.valor ? `bg-gradient-to-r ${n.color} text-white font-medium shadow-md scale-[1.02]` : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${n.bg.replace('/20', '')}`} />
              <span className="text-sm flex-1 text-left">{n.etiqueta}</span>
            </button>
          ))}
        </div>
        <AuroraButton variant="primary" className="w-full mt-4" onClick={guardar} disabled={guardando}>
          {guardado ? <Check className="w-4 h-4" /> : guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Thermometer className="w-4 h-4" />}
          {guardado ? 'Registrado' : guardando ? 'Guardando' : 'Registrar animo'}
        </AuroraButton>
      </BentoCard>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Thermometer className={`w-8 h-8 ${nivelActual.texto}`} />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Termometro de animo</h1>
          <p className="text-slate-500 dark:text-slate-400">Registra como te sientes en este momento.</p>
        </div>
      </div>

      <BentoCard className="py-10">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 text-center">Selecciona tu nivel de animo</p>
        <div className="flex items-center justify-center gap-6 mb-8">
          <div className="relative h-80 w-16 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 shadow-inner">
            <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${nivelActual.color} transition-all duration-500 rounded-b-full`} style={{ height: `${(nivel / 5) * 100}%` }} />
            <div className="absolute left-1/2 -translate-x-1/2 w-20 h-4 bg-white dark:bg-slate-900 rounded-full shadow-lg border-2 border-slate-300 dark:border-slate-600 transition-all duration-500 z-10" style={{ bottom: `${((nivel - 1) / 4) * 100}%` }} />
            {[1, 2, 3, 4].map(i => <div key={i} className="absolute left-0 right-0 h-px bg-slate-400/30 dark:bg-slate-500/30" style={{ bottom: `${(i / 4) * 100}%` }} />)}
          </div>
          <div className="flex flex-col justify-between h-80 py-1">
            {NIVELES.map((n) => (
              <button key={n.valor} onClick={() => setNivel(n.valor)}
                className={`px-4 py-2 rounded-bento-sm text-sm font-medium transition-all whitespace-nowrap ${
                  nivel === n.valor ? `bg-gradient-to-r ${n.color} text-white shadow-md scale-105` : `${n.bg} ${n.texto} hover:scale-105`
                }`}
              >{n.etiqueta}</button>
            ))}
          </div>
        </div>
        <div className="text-center mb-6">
          <p className={`text-3xl font-bold ${nivelActual.texto}`}>{nivelActual.etiqueta}</p>
        </div>
        <div className="flex justify-center">
          <AuroraButton variant="primary" onClick={guardar} disabled={guardando}>
            {guardado ? <Check className="w-4 h-4" /> : guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Thermometer className="w-4 h-4" />}
            {guardado ? 'Animo registrado' : guardando ? 'Guardando...' : 'Guardar mi animo'}
          </AuroraButton>
        </div>
      </BentoCard>
    </div>
  );
}