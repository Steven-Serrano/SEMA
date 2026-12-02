import { useState, useEffect, useRef } from 'react';
import { chatService, citasService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { MessageCircle, Send, Loader2, ArrowLeft, User } from 'lucide-react';

export default function Chat() {
  const { user } = useAuthStore();
  const [psicologos, setPsicologos] = useState([]);
  const [psicologoSeleccionado, setPsicologoSeleccionado] = useState(null);
  const [mensajes, setMensajes] = useState([]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [cargando, setCargando] = useState(false);
  const mensajesEndRef = useRef(null);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await citasService.getPsicologos();
        setPsicologos(res.data.psicologos || res.data || []);
      } catch (error) {
        console.error('Error al cargar psicologos:', error);
      }
    };
    cargar();
  }, []);

  useEffect(() => {
    if (psicologoSeleccionado) {
      cargarMensajes();
    }
  }, [psicologoSeleccionado]);

  useEffect(() => {
    mensajesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensajes]);

  const cargarMensajes = async () => {
    if (!psicologoSeleccionado) return;
    try {
      setCargando(true);
      const res = await chatService.getMensajes(psicologoSeleccionado._id);
      setMensajes(res.data.mensajes || res.data || []);
    } catch (error) {
      console.error('Error al cargar mensajes:', error);
    } finally {
      setCargando(false);
    }
  };

  const enviarMensaje = async (e) => {
    e.preventDefault();
    if (!nuevoMensaje.trim() || !psicologoSeleccionado) return;
    try {
      setEnviando(true);
      await chatService.enviarMensaje(psicologoSeleccionado._id, { contenido: nuevoMensaje });
      setNuevoMensaje('');
      await cargarMensajes();
    } catch (error) {
      console.error('Error al enviar:', error);
    } finally {
      setEnviando(false);
    }
  };

  if (psicologoSeleccionado) {
    return (
      <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)]">
        <BentoCard className="h-full flex flex-col p-0 overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-slate-200 dark:border-slate-700">
            <button onClick={() => setPsicologoSeleccionado(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white font-bold">
              {psicologoSeleccionado.nombre.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">{psicologoSeleccionado.nombre}</h3>
              <p className="text-xs text-calm-primary">{psicologoSeleccionado.especialidad || 'Psicologo'}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cargando ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-calm-primary" />
              </div>
            ) : mensajes.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Inicia la conversacion con {psicologoSeleccionado.nombre}</p>
              </div>
            ) : (
              mensajes.map((msg, i) => {
                const esPropio = msg.remitente === user?.id || msg.remitenteId === user?.id || msg.esPropio;
                return (
                  <div key={i} className={`flex ${esPropio ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${
                      esPropio
                        ? 'bg-gradient-to-r from-calm-primary to-calm-accent text-white rounded-br-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-sm'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap">{msg.contenido || msg.texto}</p>
                      <p className={`text-xs mt-1 ${esPropio ? 'text-white/70' : 'text-slate-500'}`}>
                        {new Date(msg.fecha).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={mensajesEndRef} />
          </div>

          <form onSubmit={enviarMensaje} className="p-4 border-t border-slate-200 dark:border-slate-700 flex gap-2">
            <input
              type="text"
              value={nuevoMensaje}
              onChange={(e) => setNuevoMensaje(e.target.value)}
              placeholder="Escribe tu mensaje..."
              className="flex-1 px-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
            />
            <AuroraButton variant="primary" type="submit" disabled={enviando}>
              {enviando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </AuroraButton>
          </form>
        </BentoCard>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3">
        <MessageCircle className="text-calm-primary w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Mensajes</h1>
          <p className="text-slate-500 dark:text-slate-400">Chatea con tus psicologos asignados.</p>
        </div>
      </div>

      {psicologos.length === 0 ? (
        <BentoCard className="text-center py-12">
          <MessageCircle className="w-12 h-12 mx-auto mb-3 text-slate-400" />
          <p className="text-slate-500">No hay psicologos disponibles para chatear.</p>
        </BentoCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {psicologos.map((p, i) => (
            <BentoCard key={p._id} delay={i * 0.05} className="cursor-pointer hover:scale-[1.02]" onClick={() => setPsicologoSeleccionado(p)}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white text-xl font-bold">
                  {p.nombre.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 truncate">{p.nombre}</h3>
                  <p className="text-sm text-calm-primary">{p.especialidad || 'Psicologia'}</p>
                  <p className="text-xs text-slate-500 mt-1">Click para abrir el chat</p>
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
      )}
    </div>
  );
}