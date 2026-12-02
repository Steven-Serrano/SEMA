import { Link } from 'react-router-dom';
import { Heart, Brain, Moon, Users, Shield, TrendingUp, ArrowRight, Sparkles, Check } from 'lucide-react';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import Logo from '../components/Logo';

export default function Landing() {
  const features = [
    { icono: Brain, titulo: 'Meditacion guiada', descripcion: 'Temporizadores y sesiones para calmar tu mente', color: 'text-calm-secondary', bg: 'bg-calm-secondary/10' },
    { icono: Heart, titulo: 'Diario emocional', descripcion: 'Registra tus emociones y encuentra patrones', color: 'text-calm-accent', bg: 'bg-calm-accent/10' },
    { icono: Moon, titulo: 'Control del sueno', descripcion: 'Monitorea tu descanso y mejora tu calidad de vida', color: 'text-calm-primary', bg: 'bg-calm-primary/10' },
    { icono: Users, titulo: 'Comunidad segura', descripcion: 'Comparte experiencias en un espacio protegido', color: 'text-calm-primary', bg: 'bg-calm-primary/10' },
    { icono: Shield, titulo: 'Atencion profesional', descripcion: 'Agenda citas con psicologos certificados', color: 'text-calm-accent', bg: 'bg-calm-accent/10' },
    { icono: TrendingUp, titulo: 'Seguimiento personal', descripcion: 'Visualiza tu progreso con graficos claros', color: 'text-calm-secondary', bg: 'bg-calm-secondary/10' },
  ];

  const beneficios = [
    '100% gratuito para estudiantes SENA',
    'Confidencialidad garantizada',
    'Acompañamiento profesional real',
    'Disponible 24/7 desde cualquier dispositivo',
  ];

  return (
    <div className="min-h-screen bg-calm-bg dark:bg-calm-dark">
      <header className="sticky top-0 z-40 bg-calm-surface/80 dark:bg-calm-surfaceDark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo size={36} />
            <span className="text-xl font-bold bg-gradient-to-r from-calm-primary to-calm-accent bg-clip-text text-transparent">SEMA</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <AuroraButton variant="secondary" className="py-2 px-4 text-sm">Iniciar sesion</AuroraButton>
            </Link>
            <Link to="/register">
              <AuroraButton variant="primary" className="py-2 px-4 text-sm">Registrarse</AuroraButton>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 aurora-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-20 lg:py-32 text-center">
          <div className="inline-flex items-center justify-center mb-6">
            <Logo size={80} />
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Tu bienestar mental <br />
            <span className="bg-gradient-to-r from-calm-primary via-calm-accent to-calm-secondary bg-clip-text text-transparent">
              es nuestra prioridad
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10">
            SEMA es tu espacio seguro para gestionar tus emociones, conectar con psicologos profesionales y construir habitos saludables.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register">
              <AuroraButton variant="primary" className="py-3 px-8 text-base">
                Comenzar ahora <ArrowRight className="w-4 h-4" />
              </AuroraButton>
            </Link>
            <Link to="/login">
              <AuroraButton variant="secondary" className="py-3 px-8 text-base">
                Ya tengo cuenta
              </AuroraButton>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Todo lo que necesitas en un solo lugar
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Herramientas disenadas para acompanarte en cada paso de tu bienestar emocional.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icono = f.icono;
            return (
              <BentoCard key={i} delay={i * 0.05}>
                <div className={`w-12 h-12 rounded-2xl ${f.bg} flex items-center justify-center mb-4`}>
                  <Icono className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{f.titulo}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{f.descripcion}</p>
              </BentoCard>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <BentoCard className="bg-gradient-to-br from-calm-primary/10 via-calm-accent/10 to-calm-secondary/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Por que elegir SEMA?
              </h2>
              <div className="space-y-3">
                {beneficios.map((b, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-calm-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-calm-primary" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{b}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-bento bg-white/60 dark:bg-slate-800/60 backdrop-blur text-center">
                <p className="text-3xl font-bold text-calm-primary">+500</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Estudiantes activos</p>
              </div>
              <div className="p-6 rounded-bento bg-white/60 dark:bg-slate-800/60 backdrop-blur text-center">
                <p className="text-3xl font-bold text-calm-accent">24/7</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Disponible siempre</p>
              </div>
              <div className="p-6 rounded-bento bg-white/60 dark:bg-slate-800/60 backdrop-blur text-center">
                <p className="text-3xl font-bold text-calm-secondary">100%</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Confidencial</p>
              </div>
              <div className="p-6 rounded-bento bg-white/60 dark:bg-slate-800/60 backdrop-blur text-center">
                <p className="text-3xl font-bold text-yellow-500">SENA</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Respaldo oficial</p>
              </div>
            </div>
          </div>
        </BentoCard>
      </section>

      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="relative overflow-hidden rounded-bento bg-gradient-to-br from-calm-primary to-calm-accent p-12 lg:p-16 text-center">
          <div className="absolute inset-0 aurora-bg opacity-20" />
          <div className="relative">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Comienza tu camino hacia el bienestar
            </h2>
            <p className="text-white/90 max-w-xl mx-auto mb-8">
              Unete a la comunidad SEMA y descubre un nuevo espacio para cuidar tu salud mental.
            </p>
            <Link to="/register">
              <button className="px-8 py-3 rounded-2xl bg-white text-calm-primary font-semibold hover:bg-slate-100 transition-colors inline-flex items-center gap-2">
                Crear cuenta gratis <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-700 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center text-sm text-slate-500">
          <p>SEMA - Bienestar Mental SENA. Hecho con cuidado para los estudiantes.</p>
        </div>
      </footer>
    </div>
  );
}