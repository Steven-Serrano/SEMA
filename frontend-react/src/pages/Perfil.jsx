import { useState } from 'react';
import { authService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { User, Mail, Phone, MapPin, Loader2, Camera, Save } from 'lucide-react';

export default function Perfil() {
  const { user, setUser } = useAuthStore();
  const [form, setForm] = useState({
    nombre: user?.nombre || '',
    email: user?.email || '',
    telefono: user?.telefono || '',
    ciudad: user?.ciudad || '',
  });
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setGuardando(true);
      const res = await authService.updateProfile(form);
      setUser(res.data.usuario || res.data);
      setMensaje('Perfil actualizado correctamente');
      setTimeout(() => setMensaje(''), 3000);
    } catch (error) {
      console.error('Error al actualizar:', error);
      setMensaje('Error al actualizar el perfil');
    } finally {
      setGuardando(false);
    }
  };

  const handleAvatar = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('avatar', file);
    try {
      const res = await authService.uploadAvatar(formData);
      setUser(res.data.usuario || res.data);
    } catch (error) {
      console.error('Error al subir avatar:', error);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <User className="text-calm-primary w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Mi Perfil</h1>
          <p className="text-slate-500 dark:text-slate-400">Gestiona tu informacion personal.</p>
        </div>
      </div>

      <BentoCard>
        <div className="flex items-center gap-6 mb-6 pb-6 border-b border-slate-200 dark:border-slate-700">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white text-3xl font-bold">
              {user?.nombre?.charAt(0).toUpperCase() || 'U'}
            </div>
            <label className="absolute bottom-0 right-0 p-2 rounded-full bg-calm-primary text-white cursor-pointer hover:bg-calm-primary/80 transition-colors">
              <Camera className="w-4 h-4" />
              <input type="file" accept="image/*" onChange={handleAvatar} className="hidden" />
            </label>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{user?.nombre}</h2>
            <p className="text-sm text-slate-500">{user?.email}</p>
            <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium bg-calm-primary/10 text-calm-primary capitalize">
              {user?.rol || 'usuario'}
            </span>
          </div>
        </div>

        {mensaje && (
          <div className={`mb-4 p-3 rounded-bento-sm text-sm ${
            mensaje.includes('Error') ? 'bg-red-50 dark:bg-red-900/20 text-red-600' : 'bg-calm-secondary/10 text-calm-secondary'
          }`}>
            {mensaje}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">Nombre completo</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">Correo electronico</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">Telefono</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="tel"
                  value={form.telefono}
                  onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">Ciudad</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  value={form.ciudad}
                  onChange={(e) => setForm({ ...form, ciudad: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <AuroraButton variant="primary" type="submit" disabled={guardando}>
              {guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {guardando ? 'Guardando' : 'Guardar cambios'}
            </AuroraButton>
          </div>
        </form>
      </BentoCard>
    </div>
  );
}