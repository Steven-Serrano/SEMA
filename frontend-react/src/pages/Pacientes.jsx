import { useState, useEffect } from 'react';
import { pacientesService } from '../services/api';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { Users, Mail, Phone, FileText, Loader2, Search, Eye } from 'lucide-react';

export default function Pacientes() {
  const [pacientes, setPacientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [pacienteSeleccionado, setPacienteSeleccionado] = useState(null);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await pacientesService.getPacientes();
        setPacientes(res.data.pacientes || res.data || []);
      } catch (error) {
        console.error('Error al cargar pacientes:', error);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const filtrados = pacientes.filter(p =>
    (p.nombre || '').toLowerCase().includes(busqueda.toLowerCase()) ||
    (p.email || '').toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Users className="text-calm-primary w-8 h-8" />
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Mis Pacientes</h1>
            <p className="text-slate-500 dark:text-slate-400">Lista de estudiantes asignados a ti.</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por nombre o correo..."
          className="w-full pl-12 pr-4 py-3 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
        />
      </div>

      {cargando ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-calm-primary" />
        </div>
      ) : filtrados.length === 0 ? (
        <BentoCard className="text-center py-12">
          <Users className="w-12 h-12 mx-auto mb-3 text-slate-400" />
          <p className="text-slate-500">No tienes pacientes asignados.</p>
        </BentoCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtrados.map((p, i) => (
            <BentoCard key={p._id || i} delay={i * 0.05} className="cursor-pointer hover:scale-[1.02]" onClick={() => setPacienteSeleccionado(p)}>
              <div className="flex items-start gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                  {(p.nombre || 'P').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 truncate">{p.nombre}</h3>
                  <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                    <Mail className="w-3 h-3" />
                    <span className="truncate">{p.email}</span>
                  </div>
                  {p.programaFormacion && (
                    <p className="text-xs text-calm-primary mt-1 truncate">{p.programaFormacion}</p>
                  )}
                  {p.numeroFicha && (
                    <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                      <FileText className="w-3 h-3" />
                      <span>Ficha: {p.numeroFicha}</span>
                    </div>
                  )}
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
      )}

      {pacienteSeleccionado && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setPacienteSeleccionado(null)}>
          <BentoCard className="w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white text-3xl font-bold">
                {(pacienteSeleccionado.nombre || 'P').charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{pacienteSeleccionado.nombre}</h2>
                <p className="text-sm text-calm-primary">{pacienteSeleccionado.programaFormacion || 'Estudiante'}</p>
                <p className="text-xs text-slate-500 mt-1">Ficha: {pacienteSeleccionado.numeroFicha || 'N/A'}</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 p-3 rounded-bento-sm bg-slate-50 dark:bg-slate-800">
                <Mail className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">Correo</p>
                  <p className="text-sm text-slate-800 dark:text-slate-100">{pacienteSeleccionado.email}</p>
                </div>
              </div>
              {pacienteSeleccionado.telefono && (
                <div className="flex items-center gap-3 p-3 rounded-bento-sm bg-slate-50 dark:bg-slate-800">
                  <Phone className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">Telefono</p>
                    <p className="text-sm text-slate-800 dark:text-slate-100">{pacienteSeleccionado.telefono}</p>
                  </div>
                </div>
              )}
              {pacienteSeleccionado.ciudad && (
                <div className="flex items-center gap-3 p-3 rounded-bento-sm bg-slate-50 dark:bg-slate-800">
                  <FileText className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">Ciudad</p>
                    <p className="text-sm text-slate-800 dark:text-slate-100">{pacienteSeleccionado.ciudad}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2">
              <AuroraButton variant="secondary" onClick={() => setPacienteSeleccionado(null)}>Cerrar</AuroraButton>
              <AuroraButton variant="primary" onClick={() => window.location.href = `/chat?psicologo=${pacienteSeleccionado._id}`}>
                <Mail className="w-4 h-4" /> Enviar mensaje
              </AuroraButton>
            </div>
          </BentoCard>
        </div>
      )}
    </div>
  );
}