import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Search, Stethoscope, HeartHandshake,
  CalendarDays, UserRound, ShieldCheck, Sparkles,
  SlidersHorizontal, MessageCircle, Leaf
} from "lucide-react";

export default function Psicologos() {
  const [busqueda, setBusqueda] = useState("");
  const [especialidad, setEspecialidad] = useState("Todas");

  const especialidades = [
    "Todas",
    "Psicología clínica",
    "Psicología educativa",
    "Orientación psicológica",
    "Bienestar emocional",
  ];

  return (
    <main className="min-h-screen bg-[#F4F0E8] px-5 py-8 text-[#25272B] md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link to="/dashboard" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#66766B] hover:text-[#142D27]">
          <ArrowLeft size={17} /> Volver al inicio
        </Link>

        <header className="mb-8">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#D8D0EF] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#51466F]">
            <HeartHandshake size={14} /> Acompañamiento profesional
          </span>
          <h1 className="font-serif text-4xl text-[#142D27] md:text-5xl">Encuentra acompañamiento</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#858B83]">
            Conoce a los profesionales disponibles y encuentra un espacio para hablar, ser escuchado y cuidar tu bienestar emocional.
          </p>
        </header>

        <section className="mb-7 overflow-hidden rounded-[2rem] bg-[#142D27] p-7 text-white md:p-10">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8CEBC]">No tienes que hacerlo solo</span>
              <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight md:text-4xl">
                Pedir ayuda también es una forma de cuidarte.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
                Encuentra orientación profesional en un espacio pensado para tu bienestar.
              </p>
              <Link to="/citas" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#D8D0EF] px-5 py-3 text-sm font-semibold text-[#51466F] transition hover:bg-white">
                <CalendarDays size={17} /> Solicitar una cita
              </Link>
            </div>
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 text-[#C7DCCB] md:h-32 md:w-32">
              <Stethoscope size={55} strokeWidth={1.2} />
            </div>
          </div>
        </section>

        <section className="mb-6 rounded-[2rem] border border-[#E5E0D6] bg-white p-6 md:p-7">
          <div className="mb-5 flex items-center gap-3">
            <SlidersHorizontal size={20} className="text-[#789B82]" />
            <h2 className="font-serif text-xl text-[#142D27]">Encuentra tu profesional</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_0.7fr]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B83]" size={19} />
              <input
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar por nombre..."
                className="w-full rounded-2xl border border-[#E5E0D6] bg-[#FAF9F6] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#789B82] focus:ring-2 focus:ring-[#789B82]/15"
              />
            </div>
            <select
              value={especialidad}
              onChange={(e) => setEspecialidad(e.target.value)}
              className="w-full rounded-2xl border border-[#E5E0D6] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#34433A] outline-none focus:border-[#789B82]"
            >
              {especialidades.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <p className="mt-3 text-xs text-[#858B83]">Los filtros estarán disponibles con el directorio de profesionales conectado.</p>
        </section>

        <section className="mb-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl text-[#142D27]">Profesionales disponibles</h2>
              <p className="mt-1 text-sm text-[#858B83]">Conoce las opciones de acompañamiento.</p>
            </div>
            <span className="rounded-full bg-[#DCE9DC] px-3 py-1.5 text-xs font-semibold text-[#42634B]">Directorio SEMA</span>
          </div>

          <div className="rounded-[2rem] border border-[#E5E0D6] bg-white px-6 py-12 text-center md:px-12">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-[#DCE9DC] text-[#42634B]">
              <UserRound size={38} />
            </div>
            <h3 className="font-serif text-2xl text-[#142D27]">Estamos preparando este espacio</h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#858B83]">
              Aquí aparecerán los psicólogos que se hayan registrado y estén disponibles en SEMA. No mostraremos profesionales ficticios.
            </p>
            <Link to="/citas" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#142D27] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#294B3D]">
              <CalendarDays size={17} /> Ir a mis citas
            </Link>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="flex items-start gap-4 rounded-3xl border border-[#E5E0D6] bg-white p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D8D0EF] text-[#655783]"><ShieldCheck size={21} /></span>
            <div>
              <h3 className="font-semibold text-[#142D27]">Acompañamiento responsable</h3>
              <p className="mt-1 text-xs leading-5 text-[#858B83]">Un espacio para recibir orientación de profesionales registrados en la plataforma.</p>
            </div>
          </article>
          <article className="flex items-start gap-4 rounded-3xl border border-[#E5E0D6] bg-white p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCE9DC] text-[#42634B]"><MessageCircle size={21} /></span>
            <div>
              <h3 className="font-semibold text-[#142D27]">Tu bienestar importa</h3>
              <p className="mt-1 text-xs leading-5 text-[#858B83]">Puedes dar el primer paso buscando el acompañamiento que necesitas.</p>
            </div>
          </article>
        </div>

        <footer className="py-9 text-center">
          <img src="/assets/logo.png" alt="SEMA" className="mx-auto mb-2 h-9 w-9 object-contain" />
          <p className="text-sm font-semibold text-[#142D27]">SEMA · Comunicación que sana</p>
        </footer>
      </div>
    </main>
  );
}
