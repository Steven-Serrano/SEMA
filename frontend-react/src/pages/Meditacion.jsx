import { useState, useEffect, useRef } from 'react';
import { habitosService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { Play, Pause, RotateCcw, Check, Loader2, Wind } from 'lucide-react';

const DURACIONES = [
  { minutos: 1, etiqueta: '1 min', descripcion: 'Respiracion rapida' },
  { minutos: 3, etiqueta: '3 min', descripcion: 'Pausa corta' },
  { minutos: 5, etiqueta: '5 min', descripcion: 'Sesion basica' },
  { minutos: 10, etiqueta: '10 min', descripcion: 'Sesion profunda' },
];

const PATRONES = [
  { nombre: '4-7-8 Relajante', inhala: 4, mantén: 7, exhala: 8, descripcion: 'Ideal para calmar ansiedad' },
  { nombre: 'Box Breathing', inhala: 4, mantén: 4, exhala: 4, descripcion: 'Equilibrio y concentracion' },
  { nombre: 'Respiracion Calmante', inhala: 4, mantén: 2, exhala: 6, descripcion: 'Suave y relajante' },
];

export default function Meditacion() {
  const { user } = useAuthStore();
  const [duracion, setDuracion] = useState(3);
  const [patron, setPatron] = useState(PATRONES[0]);
  const [segundosRestantes, setSegundosRestantes] = useState(3 * 60);
  const [totalSegundos, setTotalSegundos] = useState(3 * 60);
  const [estado, setEstado] = useState('idle');
  const [guardando, setGuardando] = useState(false);
  const [faseRespiracion, setFaseRespiracion] = useState('inhala');
  const [segundosFase, setSegundosFase] = useState(0);
  const intervaloRef = useRef(null);
  const respiracionRef = useRef(null);

  useEffect(() => {
    if (estado === 'activo') {
      intervaloRef.current = setInterval(() => {
        setSegundosRestantes((prev) => {
          if (prev <= 1) {
            clearInterval(intervaloRef.current);
            setEstado('completado');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      iniciarCicloRespiracion();
    }
    return () => {
      clearInterval(intervaloRef.current);
      clearTimeout(respiracionRef.current);
    };
  }, [estado, patron]);

  const iniciarCicloRespiracion = () => {
    const ejecutarFase = (fase, duracion, siguiente) => {
      setFaseRespiracion(fase);
      setSegundosFase(duracion);
      let contador = duracion;
      const tick = setInterval(() => {
        contador--;
        setSegundosFase(contador);
        if (contador <= 0) {
          clearInterval(tick);
          siguiente();
        }
      }, 1000);
    };

    const ciclo = () => {
      if (estado !== 'activo') return;
      ejecutarFase('inhala', patron.inhala, () => {
        ejecutarFase('manten', patron.mantén, () => {
          ejecutarFase('exhala', patron.exhala, () => { ciclo(); });
        });
      });
    };
    ciclo();
  };

  const seleccionarDuracion = (min) => {
    if (estado === 'activo' || estado === 'pausado') return;
    setDuracion(min);
    setTotalSegundos(min * 60);
    setSegundosRestantes(min * 60);
    setEstado('idle');
  };

  const iniciar = () => { if (estado === 'completado') reiniciar(); setEstado('activo'); };
  const pausar = () => { setEstado('pausado'); setFaseRespiracion('pausa'); };
  const reiniciar = () => {
    clearInterval(intervaloRef.current);
    clearTimeout(respiracionRef.current);
    setSegundosRestantes(totalSegundos);
    setEstado('idle');
    setFaseRespiracion('inhala');
  };

  const formatearTiempo = (s) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const seg = (s % 60).toString().padStart(2, '0');
    return `${m}:${seg}`;
  };

  const registrarSesion = async () => {
    try {
      setGuardando(true);
      await habitosService.registrarMeditacion();
      reiniciar();
    } catch (error) {
      console.error('Error al registrar meditacion:', error);
    } finally {
      setGuardando(false);
    }
  };

  const progreso = totalSegundos > 0 ? ((totalSegundos - segundosRestantes) / totalSegundos) * 100 : 0;
  const radio = 120;
  const circunferencia = 2 * Math.PI * radio;
  const offset = circunferencia - (progreso / 100) * circunferencia;

  const getEscalaRespiracion = () => {
    if (faseRespiracion === 'inhala') return 'scale-150';
    if (faseRespiracion === 'manten') return 'scale-150';
    if (faseRespiracion === 'exhala') return 'scale-100';
    return 'scale-100';
  };

  const getTextoFase = () => {
    if (faseRespiracion === 'inhala') return 'Inhala';
    if (faseRespiracion === 'manten') return 'Mantén';
    if (faseRespiracion === 'exhala') return 'Exhala';
    return 'Listo';
  };

  const getColorFase = () => {
    if (faseRespiracion === 'inhala') return 'from-calm-primary to-calm-accent';
    if (faseRespiracion === 'manten') return 'from-calm-accent to-calm-secondary';
    if (faseRespiracion === 'exhala') return 'from-calm-secondary to-calm-primary';
    return 'from-slate-400 to-slate-500';
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Wind className="text-calm-primary w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Meditacion</h1>
          <p className="text-slate-500 dark:text-slate-400">Respira, {user?.nombre?.split(' ')[0]}. Este momento es para ti.</p>
        </div>
      </div>

      <BentoCard>
        <h2 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100">Elige tu patron de respiracion</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PATRONES.map((p) => {
            const activo = patron.nombre === p.nombre;
            return (
              <button key={p.nombre} onClick={() => setPatron(p)} disabled={estado === 'activo'}
                className={`p-4 rounded-bento-sm border-2 transition-all text-left disabled:opacity-40 ${
                  activo ? 'border-calm-primary bg-calm-primary/10' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <p className={`font-semibold ${activo ? 'text-calm-primary' : 'text-slate-800 dark:text-slate-100'}`}>{p.nombre}</p>
                <p className="text-xs text-slate-500 mt-1">{p.descripcion}</p>
                <p className="text-xs text-calm-accent mt-2 font-mono">{p.inhala}s - {p.mantén}s - {p.exhala}s</p>
              </button>
            );
          })}
        </div>
      </BentoCard>

      <BentoCard className="text-center py-10">
        <h2 className="text-lg font-semibold mb-6 text-slate-800 dark:text-slate-100">Duracion de la sesion</h2>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {DURACIONES.map((d) => {
            const activo = duracion === d.minutos;
            return (
              <button key={d.minutos} onClick={() => seleccionarDuracion(d.minutos)} disabled={estado === 'activo' || estado === 'pausado'}
                className={`px-5 py-3 rounded-bento-sm border-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                  activo ? 'border-calm-primary bg-calm-primary/10 text-calm-primary font-semibold scale-105' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="block text-sm">{d.etiqueta}</span>
                <span className="block text-xs opacity-70">{d.descripcion}</span>
              </button>
            );
          })}
        </div>

        <div className="relative inline-flex items-center justify-center mb-8">
          <svg width="320" height="320" className="absolute transform -rotate-90">
            <circle cx="160" cy="160" r={radio} fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-200 dark:text-slate-700" />
            <circle cx="160" cy="160" r={radio} fill="none" stroke="url(#degradadoAurora)" strokeWidth="8" strokeLinecap="round" strokeDasharray={circunferencia} strokeDashoffset={offset} style={{ transition: 'stroke-dashoffset 1s linear' }} />
            <defs>
              <linearGradient id="degradadoAurora" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#818CF8" />
                <stop offset="50%" stopColor="#C084FC" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
            </defs>
          </svg>

          <div className={`relative w-48 h-48 rounded-full bg-gradient-to-br ${getColorFase()} flex items-center justify-center transition-transform duration-1000 ease-in-out ${getEscalaRespiracion()} ${estado === 'activo' ? '' : 'scale-100'}`}>
            <div className="absolute inset-2 rounded-full bg-white/20 backdrop-blur-sm" />
            <div className="relative text-center text-white">
              {estado === 'completado' ? (
                <Check className="w-12 h-12 mx-auto" />
              ) : (
                <>
                  <p className="text-2xl font-bold">{getTextoFase()}</p>
                  {estado === 'activo' && <p className="text-4xl font-bold mt-1 tabular-nums">{segundosFase}</p>}
                  {estado === 'idle' && <p className="text-lg mt-2">{formatearTiempo(segundosRestantes)}</p>}
                </>
              )}
            </div>
          </div>
        </div>

        {estado === 'activo' && (
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800">
              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getColorFase()} animate-pulse`} />
              <span className="text-sm text-slate-600 dark:text-slate-300">
                {patron.nombre} - {faseRespiracion === 'inhala' ? 'Respira profundo por la nariz' : faseRespiracion === 'manten' ? 'Aguanta el aire suavemente' : 'Exhala lentamente por la boca'}
              </span>
            </div>
          </div>
        )}

        <div className="flex justify-center gap-3">
          {estado === 'completado' ? (
            <AuroraButton variant="primary" onClick={registrarSesion} disabled={guardando}>
              {guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              {guardando ? 'Guardando' : 'Guardar sesion'}
            </AuroraButton>
          ) : estado === 'activo' ? (
            <AuroraButton variant="secondary" onClick={pausar}><Pause className="w-4 h-4" /> Pausar</AuroraButton>
          ) : (
            <AuroraButton variant="primary" onClick={iniciar}><Play className="w-4 h-4" /> {estado === 'pausado' ? 'Continuar' : 'Iniciar'}</AuroraButton>
          )}
          {estado !== 'idle' && estado !== 'completado' && (
            <AuroraButton variant="secondary" onClick={reiniciar}><RotateCcw className="w-4 h-4" /> Reiniciar</AuroraButton>
          )}
        </div>
      </BentoCard>
    </div>
  );
}