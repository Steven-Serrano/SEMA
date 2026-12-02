import { useState, useEffect } from 'react';
import { habitosService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { BookOpen, Loader2, Trash2, Edit2 } from 'lucide-react';

export default function Diario() {
  const { user } = useAuthStore();
  const [entradas, setEntradas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [contenido, setContenido] = useState('');

  useEffect(() => { cargarEntradas(); }, []);

  const cargarEntradas = async () => {
    try {
      setLoading(true);
      const response = await habitosService.getDiario();
      setEntradas(response.data.entradas || response.data || []);
    } catch (error) {
      console.error('Error al cargar el diario:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contenido.trim()) return;
    try {
      setGuardando(true);
      await habitosService.crearEntradaDiario({ contenido });
      setContenido('');
      await cargarEntradas();
    } catch (error) {
      console.error('Error al guardar:', error);
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!confirm('Eliminar esta entrada?')) return;
    try {
      await habitosService.eliminarEntradaDiario(id);
      await cargarEntradas();
    } catch (error) {
      console.error('Error al eliminar:', error);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <BookOpen className="text-calm-primary w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Mi Diario</h1>
          <p className="text-slate-500 dark:text-slate-400">Registra tus pensamientos, {user?.nombre?.split(' ')[0]}.</p>
        </div>
      </div>

      <BentoCard className="bg-gradient-to-br from-white to-calm-primary/5 dark:from-slate-800 dark:to-calm-primary/10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            placeholder="Como te sientes hoy? Escribe libremente..."
            rows={4}
            className="w-full px-4 py-3 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none resize-none"
            required
          />
          <div className="flex justify-end">
            <AuroraButton variant="primary" type="submit" disabled={guardando}>
              {guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Guardar Entrada'}
            </AuroraButton>
          </div>
        </form>
      </BentoCard>

      <div className="space-y-4">
        {loading ? (
          <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-calm-primary" /></div>
        ) : entradas.length === 0 ? (
          <BentoCard className="text-center py-12 text-slate-500">
            <p>Aun no tienes entradas. Animate a escribir la primera!</p>
          </BentoCard>
        ) : (
          entradas.map((entrada, i) => (
            <BentoCard key={entrada._id || i} delay={i * 0.05} className="relative group">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-xs text-slate-500 mb-2">
                    {new Date(entrada.fecha).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                  <p className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap">{entrada.contenido}</p>
                </div>
                <button onClick={() => handleEliminar(entrada._id)} className="p-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Trash2 size={18} />
                </button>
              </div>
            </BentoCard>
          ))
        )}
      </div>
    </div>
  );
}