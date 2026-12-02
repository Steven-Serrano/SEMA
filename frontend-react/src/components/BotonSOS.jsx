import { useState } from 'react';
import { sosService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import AuroraButton from './ui/AuroraButton';
import { AlertTriangle, X, Loader2, Phone, MessageCircle } from 'lucide-react';

export default function BotonSOS() {
  const [abierto, setAbierto] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const { user } = useAuthStore();

  const handleEnviar = async () => {
    try {
      setEnviando(true);
      await sosService.enviarAlerta({
        usuarioId: user?.id,
        nombre: user?.nombre,
        mensaje: 'ALERTA SOS: Este usuario necesita ayuda inmediata.',
        fecha: new Date().toISOString(),
      });
      setEnviado(true);
      setTimeout(() => {
        setEnviado(false);
        setAbierto(false);
      }, 3000);
    } catch (error) {
      console.error('Error al enviar SOS:', error);
      alert('No se pudo enviar la alerta. Llama directamente a la linea de emergencia.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setAbierto(true)}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-lg shadow-red-500/50 hover:scale-110 transition-transform flex items-center justify-center animate-breathe"
        title="Boton de panico"
      >
        <AlertTriangle className="w-8 h-8" />
      </button>

      {abierto && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setAbierto(false)}>
          <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="bg-white dark:bg-slate-900 rounded-bento p-6 shadow-2xl border-2 border-red-500/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Boton de Panico</h2>
                    <p className="text-sm text-slate-500">Ayuda inmediata</p>
                  </div>
                </div>
                <button onClick={() => setAbierto(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {enviado ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-calm-secondary/20 flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-8 h-8 text-calm-secondary" />
                  </div>
                  <p className="text-lg font-semibold text-calm-secondary">Alerta enviada</p>
                  <p className="text-sm text-slate-500 mt-2">Un psicologo se pondra en contacto contigo pronto.</p>
                </div>
              ) : (
                <>
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-bento-sm p-4 mb-4">
                    <p className="text-sm text-red-700 dark:text-red-300">
                      Al presionar el boton, se enviara una alerta de emergencia a los psicologos disponibles. Recibiras atencion prioritaria.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <AuroraButton
                      variant="danger"
                      className="w-full py-4 text-lg"
                      onClick={handleEnviar}
                      disabled={enviando}
                    >
                      {enviando ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <AlertTriangle className="w-5 h-5" />
                      )}
                      {enviando ? 'Enviando alerta...' : 'ENVIAR ALERTA DE EMERGENCIA'}
                    </AuroraButton>

                    <div className="text-center">
                      <p className="text-xs text-slate-500 mb-2">O llama directamente a la linea de emergencia:</p>
                      <a href="tel:106" className="inline-flex items-center gap-2 px-4 py-2 rounded-bento-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700">
                        <Phone className="w-4 h-4" />
                        Linea 106
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}