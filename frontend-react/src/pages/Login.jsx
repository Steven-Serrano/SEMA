import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Mail, Lock, Eye, EyeOff, Loader2, User, Shield, Briefcase } from 'lucide-react';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tipo, setTipo] = useState('usuario');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const login = useAuthStore(state => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login({ email, password }, tipo);
      if (tipo === 'admin') navigate('/admin');
      else if (tipo === 'psicologo') navigate('/dashboard-psicologo');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Credenciales incorrectas o error del servidor');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full pl-10 pr-4 py-3 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary focus:border-transparent outline-none transition-all";

  return (
    <div className="min-h-screen aurora-bg flex items-center justify-center p-4">
      <BentoCard className="w-full max-w-md p-8 backdrop-blur-2xl bg-white/80 dark:bg-slate-900/80">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-calm-primary to-calm-accent bg-clip-text text-transparent mb-2">
            Bienvenido a SEMA
          </h1>
          <p className="text-slate-600 dark:text-slate-400">Selecciona tu tipo de cuenta</p>
        </div>

        <div className="flex gap-2 mb-6">
          {[
            { id: 'usuario', icon: User, label: 'Estudiante' },
            { id: 'psicologo', icon: Briefcase, label: 'Psicologo' },
            { id: 'admin', icon: Shield, label: 'Admin' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTipo(t.id)}
              className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-bento-sm border-2 transition-all ${
                tipo === t.id 
                  ? 'border-calm-primary bg-calm-primary/10 text-calm-primary' 
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <t.icon size={18} />
              <span className="text-xs font-medium">{t.label}</span>
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-bento-sm bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm border border-red-200 dark:border-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Correo electronico</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="tu@correo.com" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Contrasena</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} placeholder="••••••••" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {tipo === 'usuario' && (
            <div className="flex justify-end">
              <Link to="/recuperar" className="text-sm text-calm-primary hover:underline">
                Olvidaste tu contrasena?
              </Link>
            </div>
          )}

          <AuroraButton variant="primary" className="w-full mt-2" type="submit" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : `Iniciar sesion como ${tipo === 'usuario' ? 'Estudiante' : tipo === 'psicologo' ? 'Psicologo' : 'Admin'}`}
          </AuroraButton>
        </form>

        {tipo === 'usuario' && (
          <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No tienes cuenta? <Link to="/register" className="text-calm-primary hover:underline font-medium">Registrate aqui</Link>
          </div>
        )}
      </BentoCard>
    </div>
  );
}