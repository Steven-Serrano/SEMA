import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/api';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { Mail, Lock, Eye, EyeOff, Loader2, Check, ArrowLeft } from 'lucide-react';

export default function Recuperar() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEnviarCorreo = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authService.recuperar(email);
      setSuccess('Revisa tu correo. Te enviamos un codigo de verificacion.');
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.error || 'No se pudo enviar el correo.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authService.resetPassword({ email, token, password });
      setSuccess('Contrasena actualizada. Ya puedes iniciar sesion.');
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.error || 'Codigo invalido o expirado.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full pl-10 pr-4 py-3 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none";

  return (
    <div className="min-h-screen aurora-bg flex items-center justify-center p-4">
      <BentoCard className="w-full max-w-md p-8 backdrop-blur-2xl bg-white/80 dark:bg-slate-900/80">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-calm-primary to-calm-accent bg-clip-text text-transparent">
            Recuperar contrasena
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            {step === 1 && 'Ingresa tu correo para recibir un codigo'}
            {step === 2 && 'Ingresa el codigo y tu nueva contrasena'}
            {step === 3 && 'Listo! Ya puedes iniciar sesion'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-bento-sm bg-red-50 dark:bg-red-900/20 text-red-600 text-sm border border-red-200 dark:border-red-800">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-bento-sm bg-calm-secondary/10 text-calm-secondary text-sm border border-calm-secondary/30 flex items-center gap-2">
            <Check size={16} />
            {success}
          </div>
        )}

        {step === 1 && (
          <form onSubmit={handleEnviarCorreo} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Correo electronico</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="tu@correo.com" />
              </div>
            </div>
            <AuroraButton variant="primary" className="w-full" type="submit" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Enviar codigo'}
            </AuroraButton>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Codigo de verificacion</label>
              <input type="text" required value={token} onChange={(e) => setToken(e.target.value)} className={inputClass} placeholder="Codigo de 6 digitos" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nueva contrasena</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} placeholder="Minimo 6 caracteres" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <AuroraButton variant="primary" className="w-full" type="submit" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Actualizar contrasena'}
            </AuroraButton>
          </form>
        )}

        {step === 3 && (
          <div className="text-center">
            <Check className="w-16 h-16 text-calm-secondary mx-auto mb-4" />
            <p className="text-slate-600 dark:text-slate-300 mb-4">Tu contrasena fue actualizada exitosamente.</p>
            <Link to="/login">
              <AuroraButton variant="primary" className="w-full">
                <ArrowLeft className="w-4 h-4" /> Ir al login
              </AuroraButton>
            </Link>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link to="/login" className="text-sm text-calm-primary hover:underline flex items-center justify-center gap-1">
            <ArrowLeft size={14} /> Volver al login
          </Link>
        </div>
      </BentoCard>
    </div>
  );
}