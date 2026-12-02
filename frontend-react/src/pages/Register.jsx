import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { User, Mail, Lock, Phone, MapPin, Calendar, Eye, EyeOff, Loader2, GraduationCap, FileText } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);

  const [form, setForm] = useState({
    nombre: '',
    documento: '',
    email: '',
    password: '',
    telefono: '',
    ciudad: '',
    fechaNacimiento: '',
    genero: '',
    numeroFicha: '',
    programaFormacion: '',
    edad: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const dataToSend = {
        ...form,
        edad: form.edad ? parseInt(form.edad) : undefined,
      };
      const res = await authService.register(dataToSend);
      await login({ email: form.email, password: form.password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al registrar. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full pl-10 pr-4 py-3 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary focus:border-transparent outline-none transition-all";

  return (
    <div className="min-h-screen aurora-bg flex items-center justify-center p-4">
      <BentoCard className="w-full max-w-2xl p-8 backdrop-blur-2xl bg-white/80 dark:bg-slate-900/80">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-calm-primary to-calm-accent bg-clip-text text-transparent mb-2">
            Crear cuenta en SEMA
          </h1>
          <p className="text-slate-600 dark:text-slate-400">Paso {step} de 2 - {step === 1 ? 'Informacion personal' : 'Datos academicos SENA'}</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-bento-sm bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm border border-red-200 dark:border-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nombre completo</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input name="nombre" value={form.nombre} onChange={handleChange} required className={inputClass} placeholder="Tu nombre" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Documento de identidad</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input name="documento" value={form.documento} onChange={handleChange} required className={inputClass} placeholder="Numero de documento" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Correo electronico</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input name="email" type="email" value={form.email} onChange={handleChange} required className={inputClass} placeholder="tu@correo.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Contrasena</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={handleChange} required className={inputClass} placeholder="Minimo 6 caracteres" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Telefono</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input name="telefono" value={form.telefono} onChange={handleChange} className={inputClass} placeholder="300 000 0000" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Ciudad</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input name="ciudad" value={form.ciudad} onChange={handleChange} className={inputClass} placeholder="Tu ciudad" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Fecha de nacimiento</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input name="fechaNacimiento" type="date" value={form.fechaNacimiento} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Genero</label>
                  <select name="genero" value={form.genero} onChange={handleChange} className={inputClass}>
                    <option value="">Seleccionar</option>
                    <option value="masculino">Masculino</option>
                    <option value="femenino">Femenino</option>
                    <option value="otro">Otro</option>
                    <option value="prefiero_no_decir">Prefiero no decir</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <AuroraButton variant="primary" type="button" onClick={() => setStep(2)}>
                  Siguiente
                </AuroraButton>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="p-4 rounded-bento-sm bg-calm-primary/10 border border-calm-primary/30 mb-4">
                <div className="flex items-center gap-2 text-calm-primary">
                  <GraduationCap size={20} />
                  <p className="text-sm font-medium">Datos de tu formacion en el SENA</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Numero de ficha</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input name="numeroFicha" value={form.numeroFicha} onChange={handleChange} required className={inputClass} placeholder="Ej: 2584739" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Edad</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input name="edad" type="number" value={form.edad} onChange={handleChange} className={inputClass} placeholder="Tu edad" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Programa de formacion</label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input name="programaFormacion" value={form.programaFormacion} onChange={handleChange} required className={inputClass} placeholder="Ej: Analisis y desarrollo de software" />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <AuroraButton variant="secondary" type="button" onClick={() => setStep(1)}>
                  Atras
                </AuroraButton>
                <AuroraButton variant="primary" type="submit" disabled={loading}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Crear cuenta'}
                </AuroraButton>
              </div>
            </div>
          )}
        </form>

        <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Ya tienes cuenta? <Link to="/login" className="text-calm-primary hover:underline font-medium">Inicia sesion</Link>
        </div>
      </BentoCard>
    </div>
  );
}