import { useState, useEffect } from 'react';
import { adminService } from '../services/api';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { Settings, Users, UserCog, Shield, TrendingUp, Loader2, Plus, Trash2, Ban, X } from 'lucide-react';

export default function Admin() {
  const [tab, setTab] = useState('estadisticas');
  const [estadisticas, setEstadisticas] = useState(null);
  const [psicologos, setPsicologos] = useState([]);
  const [estudiantes, setEstudiantes] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [mostrarForm, setMostrarForm] = useState(null);

  useEffect(() => {
    if (tab === 'estadisticas') cargarEstadisticas();
    if (tab === 'psicologos') cargarPsicologos();
    if (tab === 'estudiantes') cargarEstudiantes();
    if (tab === 'admins') cargarAdmins();
  }, [tab]);

  const cargarEstadisticas = async () => {
    try {
      setCargando(true);
      const res = await adminService.getEstadisticas();
      setEstadisticas(res.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setCargando(false);
    }
  };

  const cargarPsicologos = async () => {
    try {
      setCargando(true);
      const res = await adminService.getPsicologos();
      setPsicologos(res.data.psicologos || res.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setCargando(false);
    }
  };

  const cargarEstudiantes = async () => {
    try {
      setCargando(true);
      const res = await adminService.getEstudiantes();
      setEstudiantes(res.data.estudiantes || res.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setCargando(false);
    }
  };

  const cargarAdmins = async () => {
    try {
      setCargando(true);
      const res = await adminService.getAdmins();
      setAdmins(res.data.admins || res.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setCargando(false);
    }
  };

  const eliminarPsicologo = async (id) => {
    if (!confirm('Eliminar este psicologo?')) return;
    try {
      await adminService.eliminarPsicologo(id);
      await cargarPsicologos();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const banearEstudiante = async (id) => {
    if (!confirm('Banear este estudiante?')) return;
    try {
      await adminService.banearEstudiante(id);
      await cargarEstudiantes();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const tabs = [
    { id: 'estadisticas', label: 'Estadisticas', icono: TrendingUp },
    { id: 'psicologos', label: 'Psicologos', icono: UserCog },
    { id: 'estudiantes', label: 'Estudiantes', icono: Users },
    { id: 'admins', label: 'Administradores', icono: Shield },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Settings className="text-calm-primary w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Panel de Administracion</h1>
          <p className="text-slate-500 dark:text-slate-400">Gestiona la plataforma SEMA.</p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map(t => {
          const Icono = t.icono;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-bento-sm whitespace-nowrap transition-all ${
                tab === t.id
                  ? 'bg-calm-primary text-white font-medium'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Icono className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {cargando ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-calm-primary" />
        </div>
      ) : (
        <>
          {tab === 'estadisticas' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <BentoCard>
                <p className="text-sm text-slate-500">Total estudiantes</p>
                <p className="text-3xl font-bold text-calm-primary mt-2">{estadisticas?.totalEstudiantes || 0}</p>
              </BentoCard>
              <BentoCard>
                <p className="text-sm text-slate-500">Total psicologos</p>
                <p className="text-3xl font-bold text-calm-accent mt-2">{estadisticas?.totalPsicologos || 0}</p>
              </BentoCard>
              <BentoCard>
                <p className="text-sm text-slate-500">Citas este mes</p>
                <p className="text-3xl font-bold text-calm-secondary mt-2">{estadisticas?.citasMes || 0}</p>
              </BentoCard>
              <BentoCard>
                <p className="text-sm text-slate-500">Usuarios activos</p>
                <p className="text-3xl font-bold text-yellow-500 mt-2">{estadisticas?.usuariosActivos || 0}</p>
              </BentoCard>
            </div>
          )}

          {tab === 'psicologos' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <AuroraButton variant="primary" onClick={() => setMostrarForm('psicologo')}>
                  <Plus className="w-4 h-4" /> Nuevo psicologo
                </AuroraButton>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {psicologos.map((p, i) => (
                  <BentoCard key={p._id || i} delay={i * 0.05}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white font-bold">
                          {(p.nombre || 'P').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800 dark:text-slate-100">{p.nombre}</h3>
                          <p className="text-sm text-calm-primary">{p.especialidad || 'General'}</p>
                          <p className="text-xs text-slate-500">{p.email}</p>
                        </div>
                      </div>
                      <button onClick={() => eliminarPsicologo(p._id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </BentoCard>
                ))}
              </div>
            </div>
          )}

          {tab === 'estudiantes' && (
            <BentoCard>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-300">Nombre</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-300">Email</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-300">Estado</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-300">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {estudiantes.map((e, i) => (
                      <tr key={e._id || i} className="border-b border-slate-100 dark:border-slate-800">
                        <td className="py-3 px-4 text-sm text-slate-800 dark:text-slate-100">{e.nombre}</td>
                        <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">{e.email}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            e.activo !== false ? 'bg-calm-secondary/10 text-calm-secondary' : 'bg-red-500/10 text-red-500'
                          }`}>
                            {e.activo !== false ? 'Activo' : 'Baneado'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex justify-end gap-2">
                            {e.activo !== false && (
                              <button onClick={() => banearEstudiante(e._id)} className="p-2 text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 rounded-full">
                                <Ban className="w-4 h-4" />
                              </button>
                            )}
                            <button onClick={() => adminService.eliminarEstudiante(e._id).then(cargarEstudiantes)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </BentoCard>
          )}

          {tab === 'admins' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <AuroraButton variant="primary" onClick={() => setMostrarForm('admin')}>
                  <Plus className="w-4 h-4" /> Nuevo admin
                </AuroraButton>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {admins.map((a, i) => (
                  <BentoCard key={a._id || i} delay={i * 0.05}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-calm-accent to-calm-primary flex items-center justify-center text-white font-bold">
                          {(a.nombre || 'A').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800 dark:text-slate-100">{a.nombre}</h3>
                          <p className="text-xs text-slate-500">{a.email}</p>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs bg-calm-accent/10 text-calm-accent">
                            {a.tipo || a.rol || 'admin'}
                          </span>
                        </div>
                      </div>
                      <button onClick={() => adminService.eliminarAdmin(a._id).then(cargarAdmins)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </BentoCard>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {mostrarForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <BentoCard className="w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">
                {mostrarForm === 'psicologo' ? 'Nuevo psicologo' : 'Nuevo administrador'}
              </h3>
              <button onClick={() => setMostrarForm(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-500 mb-4">
              Esta funcion requiere configuracion adicional del backend. Por ahora puedes gestionar los existentes.
            </p>
            <div className="flex justify-end">
              <AuroraButton variant="secondary" onClick={() => setMostrarForm(null)}>Cerrar</AuroraButton>
            </div>
          </BentoCard>
        </div>
      )}
    </div>
  );
}