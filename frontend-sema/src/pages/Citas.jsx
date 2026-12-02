import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, CalendarDays, Clock3, UserRound, Search,
  CalendarPlus, ClipboardList, Info, Sparkles
} from "lucide-react";

export default function Citas() {
  const [profesional, setProfesional] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [motivo, setMotivo] = useState("");

  const hoy = new Date().toLocaleDateString("en-CA");

  return (
    <main className="min-h-screen bg-[#F4F0E8] px-5 py-8 text-[#25272B] md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link to="/dashboard" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#66766B] hover:text-[#142D27]">
          <ArrowLeft size={17} /> Volver al inicio
        </Link>

        <header className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#D8D0EF] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#51466F]">
              <Sparkles size={14} /> Acompañamiento profesional
            </span>
            <h1 className="font-serif text-4xl text-[#142D27] md:text-5xl">Mis citas</h1>
            <p className="mt-3 max-w-xl text-[#858B83]">
              Pedir ayuda también es una forma de cuidarte. Organiza tus espacios de acompañamiento.
            </p>
          </div>
          <Link to="/psicologos" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#D8D0EF] bg-white px-5 py-3 text-sm font-semibold text-[#51466F] transition hover:bg-[#D8D0EF]/40">
            <Search size={17} /> Conocer profesionales
          </Link>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_0.9fr]">
          <section className="rounded-3xl border border-[#E5E0D6] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCE9DC] text-[#42634B]">
                <CalendarPlus size={23} />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-[#142D27]">Agendar una sesión</h2>
                <p className="text-sm text-[#858B83]">Elige el espacio que mejor se adapte a ti.</p>
              </div>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#34433A]">Profesional</label>
                <div className="relative">
                  <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B83]" size={18} />
                  <select value={profesional} onChange={(e) => setProfesional(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-[#E5E0D6] bg-[#F8F7F3] py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[#789B82]">
                    <option value="">Los profesionales aparecerán aquí</option>
                  </select>
                </div>
                <p className="mt-2 text-xs text-[#858B83]">La lista se cargará desde los profesionales registrados en SEMA.</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#34433A]">Fecha</label>
                  <div className="relative">
                    <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B83]" size={18} />
                    <input type="date" min={hoy} value={fecha} onChange={(e) => { setFecha(e.target.value); setHora(""); }}
                      className="w-full rounded-2xl border border-[#E5E0D6] bg-[#F8F7F3] py-3.5 pl-11 pr-3 text-sm outline-none focus:border-[#789B82]" />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#34433A]">Horario disponible</label>
                  <div className="relative">
                    <Clock3 className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B83]" size={18} />
                    <select value={hora} onChange={(e) => setHora(e.target.value)} disabled={!profesional || !fecha}
                      className="w-full rounded-2xl border border-[#E5E0D6] bg-[#F8F7F3] py-3.5 pl-11 pr-3 text-sm outline-none focus:border-[#789B82] disabled:cursor-not-allowed disabled:opacity-60">
                      <option value="">Selecciona fecha y profesional</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#34433A]">Motivo de consulta <span className="font-normal text-[#858B83]">(opcional)</span></label>
                <textarea value={motivo} onChange={(e) => setMotivo(e.target.value)} rows={4} maxLength={500}
                  placeholder="Cuéntanos brevemente qué te gustaría trabajar en este espacio..."
                  className="w-full resize-none rounded-2xl border border-[#E5E0D6] bg-[#F8F7F3] p-4 text-sm outline-none placeholder:text-[#A0A49D] focus:border-[#789B82]" />
                <p className="mt-1 text-right text-xs text-[#A0A49D]">{motivo.length}/500</p>
              </div>

              <button type="button" disabled
                className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl bg-[#142D27] px-5 py-4 font-semibold text-white opacity-50">
                <CalendarPlus size={18} /> Confirmar cita
              </button>
              <p className="text-center text-xs text-[#858B83]">La agenda se habilitará al conectar los horarios reales de los profesionales.</p>
            </form>
          </section>

          <section className="rounded-3xl border border-[#E5E0D6] bg-white p-6 md:p-8">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8D0EF] text-[#51466F]">
                <ClipboardList size={23} />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-[#142D27]">Mis próximas citas</h2>
                <p className="text-sm text-[#858B83]">Tus sesiones y su estado.</p>
              </div>
            </div>

            <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-[#F8F7F3] px-6 text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#E8E2D7]">
                <CalendarDays size={34} className="text-[#6B665B]" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl text-[#142D27]">Tu agenda está esperando</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-[#858B83]">
                Aquí podrás consultar tus citas pendientes, confirmadas, completadas o canceladas.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#66766B]">
                <Info size={14} /> Sin citas cargadas todavía
              </div>
            </div>
          </section>
        </div>

        <footer className="py-9 text-center">
          <img src="/assets/logo.png" alt="SEMA" className="mx-auto mb-2 h-9 w-9 object-contain" />
          <p className="text-sm font-semibold text-[#142D27]">SEMA · Comunicación que sana</p>
          <p className="mt-1 text-xs text-[#858B83]">Pedir acompañamiento también es valentía.</p>
        </footer>
      </div>
    </main>
  );
}
