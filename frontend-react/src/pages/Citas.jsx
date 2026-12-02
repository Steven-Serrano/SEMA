import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { citasService } from '../services/api';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { Calendar, Clock, User, Loader2, X, Check, AlertCircle } from 'lucide-react';

export default function Citas() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const psicologoId = searchParams.get('psicologo');

  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mostrarFormulario, setMostrarFormulario] = useState(!!psicologoId);
  const [psicologos, setPsicologos] = useState([]);

  const [form, setForm] = useState({
    psicologoId: psicologoId || '',
    fecha: '',
    hora: '',
    motivo: '',
  });
  const [disponibilidad, setDisponibilidad] = useState([]);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    cargarCitas();
    cargarPsicologos();
  }, []);

  useEffect(() => {
    if (form.psicologoId && form.fecha) {
      cargarDisponibilidad();
    }
  }, [form.psicologoId, form.fecha]);

  const cargarCitas = async () => {
    try {
      const res = await citasService.getCitasUsuario();
      setCitas(res.data.citas || res.data || []);
    } catch (error) {
      console.error('Error al cargar citas:', error);
    } finally {
      setCargando(false);
    }
  };

  const cargarPsicologos = async () => {
    try {
      const res = await citasService.getPsicologos();
      setPsicologos(res.data.psicologos || res.data || []);
    } catch (error) {
      console.error('Error al cargar psicologos:', error);
    }
  };

  const cargarDisponibilidad = async () => {
    try {
      const res = await citasService.getDisponibilidad(form.psicologoId, form.fecha);
      setDisponibilidad(res.data.horarios || res.data || []);
    } catch (error) {
      setDisponibilidad([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.psicologoId || !form.fecha || !form.hora) return;
    try {
      setGuardando(true);
      await citasService.crearCita(form);
      setMostrarFormulario(false);
      setForm({ psicologoId: '', fecha: '', hora: '', motivo: '' });
      await cargarCitas();
    } catch (error) {
      console.error('Error al crear cita:', error);
    } finally {
      setGuardando(false);
    }
  };

  const cancelarCita = async (id) => {
    if (!confirm('Seguro que deseas cancelar esta cita?')) return;
    try {
      await citasService.cancelarCita(id);
      await cargarCitas();
    } catch (error) {
      console.error('Error al cancelar:', error);
    }
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'confirmada': return 'text-calm-secondary bg-calm-secondary/10';
      case 'pendiente': return 'text-yellow-500 bg-yellow-500/10';
      case 'cancelada': return 'text-red-500 bg-red-500/10';
      case 'completada': return 'text-calm-primary bg-calm-primary/10';
      default: return 'text-slate-500 bg-slate-500/10';
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Calendar className="text-calm-primary w-8 h-8" />
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Mis Citas</h1>
            <p className="text-slate-500 dark:text-slate-400">Gestiona tus sesiones con psicologos.</p>
          </div>
        </div>
        <AuroraButton variant="primary" onClick={() => setMostrarFormulario(!mostrarFormulario)}>
          {mostrarFormulario ? <X className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
          {mostrarFormulario ? 'Cancelar' : 'Nueva cita'}
        </AuroraButton>
      </div>

      {mostrarFormulario && (
        <BentoCard className="bg-gradient-to-br from-white to-calm-primary/5 dark:from-slate-800 dark:to-calm-primary/10">
          <h2 className="text-lg font-semibold mb-4">Agendar nueva cita</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">Psicologo</label>
              <select
                value={form.psicologoId}
                onChange={(e) => setForm({ ...form, psicologoId: e.target.value })}
                required
                className="w-full px-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
              >
                <option value="">Selecciona un psicologo</option>
                {psicologos.map(p => (
                  <option key={p._id} value={p._id}>{p.nombre} - {p.especialidad || 'General'}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">Fecha</label>
                <input
                  type="date"
                  value={form.fecha}
                  onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  className="w-full px-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">Hora</label>
                <select
                  value={form.hora}
                  onChange={(e) => setForm({ ...form, hora: e.target.value })}
                  required
                  disabled={!form.fecha || !form.psicologoId}
                  className="w-full px-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none disabled:opacity-50"
                >
                  <option value="">Selecciona hora</option>
                  {disponibilidad.map((h, i) => (
                    <option key={i} value={h}>{h}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">Motivo (opcional)</label>
              <textarea
                value={form.motivo}
                onChange={(e) => setForm({ ...form, motivo: e.target.value })}
                rows={3}
                placeholder="Describe brevemente el motivo de la cita..."
                className="w-full px-4 py-3 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none resize-none"
              />
            </div>

            <div className="flex justify-end gap-2">
              <AuroraButton variant="secondary" type="button" onClick={() => setMostrarFormulario(false)}>
                Cancelar
              </AuroraButton>
              <AuroraButton variant="primary" type="submit" disabled={guardando}>
                {guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                {guardando ? 'Agendando' : 'Confirmar cita'}
              </AuroraButton>
            </div>
          </form>
        </BentoCard>
      )}

      {cargando ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-calm-primary" />
        </div>
      ) : citas.length === 0 ? (
        <BentoCard className="text-center py-12">
          <Calendar className="w-12 h-12 mx-auto mb-3 text-slate-400" />
          <p className="text-slate-500">Aun no tienes citas agendadas.</p>
        </BentoCard>
      ) : (
        <div className="space-y-4">
          {citas.map((cita, i) => {
            const psicologo = psicologos.find(p => p._id === cita.psicologoId) || {};
            return (
              <BentoCard key={cita._id || i} delay={i * 0.05}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white font-bold">
                      {(psicologo.nombre || 'P').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-slate-100">{psicologo.nombre || 'Psicologo'}</h3>
                      <p className="text-sm text-calm-primary">{psicologo.especialidad || 'Psicologia'}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {cita.fecha}</span>
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {cita.hora}</span>
                      </div>
                      {cita.motivo && <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{cita.motivo}</p>}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getEstadoColor(cita.estado)}`}>
                      {cita.estado || 'pendiente'}
                    </span>
                    {cita.estado !== 'cancelada' && cita.estado !== 'completada' && (
                      <button
                        onClick={() => cancelarCita(cita._id)}
                        className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"
                      >
                        <X className="w-3 h-3" /> Cancelar
                      </button>
                    )}
                  </div>
                </div>
              </BentoCard>
            );
          })}
        </div>
      )}
    </div>
  );
}