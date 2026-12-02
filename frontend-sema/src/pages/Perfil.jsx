import { Link } from "react-router-dom";
import {
  ArrowLeft, UserRound, Mail, MapPin, Phone, CalendarDays,
  FileText, Pencil, ClipboardList, Heart, MessageCircle, Flame,
  Camera, Sparkles
} from "lucide-react";

const datos = [
  { label: "Documento", icon: FileText },
  { label: "Teléfono", icon: Phone },
  { label: "Ciudad", icon: MapPin },
  { label: "Fecha de nacimiento", icon: CalendarDays },
];

export default function Perfil() {
  return (
    <main className="min-h-screen bg-[#F4F0E8] px-5 py-8 text-[#25272B] md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link to="/dashboard" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#66766B] hover:text-[#142D27]">
          <ArrowLeft size={17} /> Volver al inicio
        </Link>

        <header className="mb-8">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#D8D0EF] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#51466F]">
            <Sparkles size={14} /> Tu espacio personal
          </span>
          <h1 className="font-serif text-4xl text-[#142D27] md:text-5xl">Mi perfil</h1>
          <p className="mt-3 text-sm text-[#858B83]">Tu historia, tu información y el camino que recorres en SEMA.</p>
        </header>

        <section className="relative mb-6 overflow-hidden rounded-[2rem] bg-[#142D27] p-7 text-white md:p-10">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#789B82]/20 blur-2xl" />
          <div className="relative flex flex-col items-center gap-6 md:flex-row">
            <div className="relative">
              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white/20 bg-white/10">
                <img src="/assets/avatar-default.png" alt="Foto de perfil" className="h-full w-full object-cover" />
              </div>
              <button type="button" disabled title="Disponible al conectar la edición del perfil" className="absolute bottom-0 right-0 flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full bg-[#D8D0EF] text-[#51466F] opacity-70">
                <Camera size={17} />
              </button>
            </div>
            <div className="text-center md:text-left">
              <p className="text-sm text-[#B8CEBC]">Bienvenido a tu espacio</p>
              <h2 className="mt-1 font-serif text-3xl">Tu perfil SEMA</h2>
              <p className="mt-2 text-sm text-white/60">Los datos de tu cuenta aparecerán aquí al iniciar sesión.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs">✦ Miembro SEMA</span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Cuenta personal</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-6 rounded-3xl border border-[#E5E0D6] bg-white p-6 md:p-8">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl text-[#142D27]">Información personal</h2>
              <p className="mt-1 text-sm text-[#858B83]">Los datos asociados a tu cuenta.</p>
            </div>
            <span className="rounded-xl bg-[#F4F0E8] p-3 text-[#66766B]"><UserRound size={21} /></span>
          </div>

          <div className="mb-5 rounded-2xl bg-[#F8F7F3] p-4">
            <div className="flex items-center gap-3">
              <Mail size={19} className="text-[#789B82]" />
              <div>
                <p className="text-xs text-[#858B83]">Correo electrónico</p>
                <p className="mt-1 text-sm font-medium text-[#34433A]">Pendiente de conexión</p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {datos.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-[#EEECE5] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCE9DC] text-[#42634B]"><Icon size={19} /></span>
                <div>
                  <p className="text-xs text-[#858B83]">{label}</p>
                  <p className="mt-1 text-sm font-medium text-[#34433A]">Pendiente de conexión</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-[#EEECE5] p-4">
            <p className="text-xs text-[#858B83]">Biografía</p>
            <p className="mt-2 text-sm text-[#858B83]">Todavía no hay información disponible.</p>
          </div>

          <Link to="/configuracion" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#142D27] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#294B3D]">
            <Pencil size={16} /> Ir a configuración
          </Link>
        </section>

        <section className="rounded-3xl border border-[#E5E0D6] bg-white p-6 md:p-8">
          <h2 className="font-serif text-2xl text-[#142D27]">Mi recorrido en SEMA</h2>
          <p className="mt-1 text-sm text-[#858B83]">Pequeños indicadores de tu proceso personal.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Registros emocionales", icon: ClipboardList, color: "bg-[#D8D0EF]" },
              { label: "Citas realizadas", icon: CalendarDays, color: "bg-[#DCE9DC]" },
              { label: "Mensajes enviados", icon: MessageCircle, color: "bg-[#E8E2D7]" },
              { label: "Días en SEMA", icon: Flame, color: "bg-[#F5E3D7]" },
            ].map(({ label, icon: Icon, color }) => (
              <article key={label} className="rounded-2xl bg-[#F8F7F3] p-5">
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                  <Icon size={21} className="text-[#344D40]" />
                </div>
                <p className="text-2xl font-semibold text-[#142D27]">—</p>
                <p className="mt-1 text-xs leading-5 text-[#858B83]">{label}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="py-9 text-center">
          <img src="/assets/logo.png" alt="SEMA" className="mx-auto mb-2 h-9 w-9 object-contain" />
          <p className="text-sm font-semibold text-[#142D27]">SEMA · Comunicación que sana</p>
        </footer>
      </div>
    </main>
  );
}
