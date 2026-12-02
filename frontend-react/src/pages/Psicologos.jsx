import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { citasService } from '../services/api';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { Users, Phone, Mail, Calendar, Loader2, Search, Star } from 'lucide-react';

export default function Psicologos() {
  const [psicologos, setPsicologos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await citasService.getPsicologos();
        setPsicologos(res.data.psicologos || res.data || []);
      } catch (error) {
        console.error('Error al cargar psicologos:', error);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const filtrados = psicologos.filter(p =>
    (p.nombre || '').toLowerCase().includes(busqueda.toLowerCase()) ||
    (p.especialidad || '').toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Users className="text-calm-primary w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Directorio de Psicologos</h1>
          <p className="text-slate-500 dark:text-slate-400">Encuentra al profesional adecuado para ti.</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por nombre o especialidad..."
          className="w-full pl-12 pr-4 py-3 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
        />
      </div>

      {cargando ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-calm-primary" />
        </div>
      ) : filtrados.length === 0 ? (
        <BentoCard className="text-center py-12">
          <p className="text-slate-500">No se encontraron psicologos.</p>
        </BentoCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtrados.map((p, i) => (
            <BentoCard key={p._id || i} delay={i * 0.05} className="flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white text-2xl font-bold">
                  {(p.nombre || 'P').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 truncate">{p.nombre}</h3>
                  <p className="text-sm text-calm-primary">{p.especialidad || 'Psicologia general'}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs text-slate-500">{p.calificacion || '4.8'}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4 flex-1">
                {p.email && (
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{p.email}</span>
                  </div>
                )}
                {p.telefono && (
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Phone className="w-4 h-4" />
                    <span>{p.telefono}</span>
                  </div>
                )}
                {p.descripcion && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mt-2">{p.descripcion}</p>
                )}
              </div>

              <AuroraButton
                variant="primary"
                className="w-full"
                onClick={() => navigate(`/citas/nueva?psicologo=${p._id}`)}
              >
                <Calendar className="w-4 h-4" /> Agendar cita
              </AuroraButton>
            </BentoCard>
          ))}
        </div>
      )}
    </div>
  );
}