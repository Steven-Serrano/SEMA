import { useState, useEffect, useRef } from 'react';
import { notificacionesService } from '../services/api';
import { Bell, Check, Trash2, Loader2, MessageCircle, Calendar, AlertTriangle } from 'lucide-react';

export default function Notificaciones() {
  const [notificaciones, setNotificaciones] = useState([]);
  const [abierto, setAbierto] = useState(false);
  const [cargando, setCargando] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (abierto) cargarNotificaciones();
  }, [abierto]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setAbierto(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const cargarNotificaciones = async () => {
    try {
      setCargando(true);
      const res = await notificacionesService.getNotificaciones();
      setNotificaciones(res.data.notificaciones || res.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setCargando(false);
    }
  };

  const marcarLeida = async (id) => {
    try {
      await notificacionesService.marcarLeida(id);
      await cargarNotificaciones();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const marcarTodas = async () => {
    try {
      await notificacionesService.marcarTodasLeidas();
      await cargarNotificaciones();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const noLeidas = notificaciones.filter(n => !n.leida).length;

  const getIcono = (tipo) => {
    if (tipo?.includes('mensaje')) return <MessageCircle className="w-4 h-4 text-calm-primary" />;
    if (tipo?.includes('cita')) return <Calendar className="w-4 h-4 text-calm-accent" />;
    if (tipo?.includes('sos') || tipo?.includes('emergencia')) return <AlertTriangle className="w-4 h-4 text-red-500" />;
    return <Bell className="w-4 h-4 text-slate-400" />;
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setAbierto(!abierto)}
        className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
      >
        <Bell size={20} />
        {noLeidas > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
            {noLeidas > 9 ? '9+' : noLeidas}
          </span>
        )}
      </button>

      {abierto && (
        <div className="absolute right-0 top-12 w-80 bg-white dark:bg-slate-900 rounded-bento shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
          <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">Notificaciones</h3>
            {noLeidas > 0 && (
              <button onClick={marcarTodas} className="text-xs text-calm-primary hover:underline flex items-center gap-1">
                <Check className="w-3 h-3" /> Marcar todas
              </button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {cargando ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-calm-primary" />
              </div>
            ) : notificaciones.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <Bell className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Sin notificaciones</p>
              </div>
            ) : (
              notificaciones.map((n, i) => (
                <div
                  key={n._id || i}
                  className={`p-3 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
                    !n.leida ? 'bg-calm-primary/5' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 flex-shrink-0">
                      {getIcono(n.tipo)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-800 dark:text-slate-100">{n.mensaje || n.texto}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {new Date(n.fecha).toLocaleString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    {!n.leida && (
                      <button onClick={() => marcarLeida(n._id)} className="p-1 text-calm-primary hover:bg-calm-primary/10 rounded">
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}