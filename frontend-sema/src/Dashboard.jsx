import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronDown, CircleHelp, Compass, Heart, Home, Leaf,
  Menu, MessageCircle, Moon, Plus, Search, Settings, LogOut,
  ShieldCheck, Sparkles, Sun, Users, Wind, X
} from "lucide-react";

import { cerrarSesion, obtenerUsuario } from "./services/auth";

const routes = {
  "Inicio": "/dashboard",
  "Mi bienestar": "/seguimiento",
  "Psicólogos": "/psicologos",
  "Comunidad": "/comunidad",
  "Mis citas": "/citas",
  "Diario emocional": "/diario",
  "Meditación": "/meditacion",
  "Sueño": "/sueno",
  "Mi progreso": "/seguimiento",
  "Mi perfil": "/perfil",
};

const navigation = [
  { label: "Inicio", icon: Home },
  { label: "Mi bienestar", icon: Heart },
  { label: "Psicólogos", icon: Users },
  { label: "Comunidad", icon: Compass },
  { label: "Mis citas", icon: CalendarDays },
];

const tools = [
  { label: "Diario emocional", icon: Leaf },
  { label: "Meditación", icon: Wind },
  { label: "Sueño", icon: Moon },
  { label: "Mi progreso", icon: Activity },
];

function Sidebar({ active, setActive, open, setOpen, navigate, onLogout, usuario }) {
  return (
    <>
      {open && (
        <button
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-[#142D27]/30 backdrop-blur-sm lg:hidden"
          aria-label="Cerrar menú"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#142D27]/5 bg-[#FBFAF6] px-6 py-7 transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo.png"
              alt="Logo oficial de SEMA"
              className="h-12 w-12 shrink-0 object-contain"
            />
            <div>
              <h1 className="text-[23px] font-extrabold tracking-[-1.5px] text-sema-forest">SEMA<span className="text-sema-green">.</span></h1>
              <p className="text-[9px] font-bold tracking-wide text-sema-muted">Comunicación que sana</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="lg:hidden"><X size={21}/></button>
        </div>

        <div className="mb-3 px-3 section-label">ESPACIO PERSONAL</div>
        <nav className="space-y-1">
          {navigation.map(({ label, icon: Icon, count }) => (
            <button
              key={label}
              onClick={() => { setActive(label); setOpen(false); navigate(routes[label]); }}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-[13px] font-semibold transition-all ${active === label ? "bg-sema-forest text-white shadow-lg shadow-sema-forest/15" : "text-[#777F78] hover:bg-[#EDEFE8] hover:text-sema-forest"}`}
            >
              <Icon size={18} strokeWidth={1.8}/>
              <span className="flex-1">{label}</span>
              {count && <span className={`rounded-full px-2 py-0.5 text-[10px] ${active === label ? "bg-white/15" : "bg-sema-lavender text-sema-forest"}`}>{count}</span>}
            </button>
          ))}
        </nav>

        <div className="mb-3 mt-10 px-3 section-label">HERRAMIENTAS</div>
        <nav className="space-y-1">
          {tools.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => { setActive(label); setOpen(false); navigate(routes[label]); }}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-[13px] font-semibold transition-all ${active === label ? "bg-sema-forest text-white" : "text-[#777F78] hover:bg-[#EDEFE8] hover:text-sema-forest"}`}
            >
              <Icon size={18} strokeWidth={1.8}/>
              {label}
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <div className="relative mb-6 overflow-hidden rounded-[25px] bg-[#E8E9DF] p-5">
            <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-[#D0D7C9]"/>
            <Sparkles className="relative mb-3 text-sema-forest" size={21}/>
            <p className="relative text-sm font-bold leading-snug text-sema-forest">Un pequeño paso también es progreso.</p>
            <p className="relative mt-2 text-[11px] leading-relaxed text-[#65756A]">Tu bienestar merece un espacio todos los días.</p>
          </div>
       </div>
      </aside>
    </>
  );
}

function App() {
  const navigate = useNavigate();
  const usuario = obtenerUsuario();
  const onLogout = () => {
    cerrarSesion();
    navigate("/login", { replace: true });
  };
  const [active, setActive] = useState("Inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [mood, setMood] = useState("");
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const nombreUsuario = usuario?.nombre?.trim() || "Aprendiz SENA";
  const nombreCorto = usuario?.nombre?.trim()?.split(/\s+/)[0] || "";
  const fechaActual = new Intl.DateTimeFormat("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  const fechaEncabezado =
    fechaActual.charAt(0).toUpperCase() + fechaActual.slice(1);

  const iniciales = nombreUsuario
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");

  return (
    <div className={`min-h-screen ${dark ? "bg-[#17231F] text-white" : "bg-[#F4F0E8] text-sema-charcoal"}`}>
      <Sidebar active={active} setActive={setActive} open={menuOpen} setOpen={setMenuOpen} navigate={navigate} onLogout={onLogout}/>

      <main className="min-h-screen lg:ml-[270px]">
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#142D27]/5 bg-[#F4F0E8]/85 px-5 backdrop-blur-xl md:px-10">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen(true)} className="rounded-xl p-2 hover:bg-white lg:hidden" aria-label="Abrir menú"><Menu size={22}/></button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-sema-muted">MI ESPACIO / {active.toUpperCase()}</p>
              <p className="mt-1 text-sm font-bold text-sema-forest">Tu bienestar, a tu ritmo.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden h-10 w-52 items-center gap-2 rounded-full border border-[#142D27]/10 bg-white/70 px-4 md:flex">
              <Search size={15} className="text-sema-muted"/>
              <span className="text-[11px] text-sema-muted">Buscar en SEMA...</span>
            </div>
            <button onClick={() => setDark(!dark)} className="rounded-full border border-[#142D27]/10 bg-white/70 p-2.5 text-sema-forest transition hover:bg-sema-lavender" aria-label="Cambiar tema">
              {dark ? <Sun size={17}/> : <Moon size={17}/>}
            </button>
            <button className="relative rounded-full border border-[#142D27]/10 bg-white/70 p-2.5 text-sema-forest" aria-label="Notificaciones">
              <Bell size={17}/>
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#B97983]"/>
            </button>
                        <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-2 rounded-full border border-[#142D27]/10 bg-white/80 py-1.5 pl-1.5 pr-3 shadow-sm transition hover:border-[#789B82]/40 hover:bg-[#EDEFE8]"
                aria-label="Abrir menú de mi cuenta"
                aria-expanded={profileMenuOpen}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sema-forest text-xs font-bold text-white">
                  {iniciales || "A"}
                </div>
                <div className="hidden text-left sm:block">
                  <p className="max-w-[130px] truncate text-xs font-bold text-sema-forest">{nombreUsuario}</p>
                  <p className="text-[10px] font-medium text-sema-muted">Mi cuenta</p>
                </div>
                <ChevronDown size={16} className={`text-sema-muted transition-transform ${profileMenuOpen ? "rotate-180" : ""}`}/>
              </button>

              {profileMenuOpen && (
                <>
                  <button
                    type="button"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setProfileMenuOpen(false)}
                    aria-label="Cerrar menú de usuario"
                  />
                  <div className="absolute right-0 top-full z-50 mt-3 w-72 overflow-hidden rounded-2xl border border-[#142D27]/10 bg-[#FBFAF6] p-2 shadow-xl">
                    <div className="flex items-center gap-3 border-b border-[#142D27]/10 px-3 py-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sema-lavender text-sm font-extrabold text-sema-forest">
                        {iniciales || "A"}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-sema-forest">{nombreUsuario}</p>
                        <p className="truncate text-xs text-sema-muted">{usuario?.email || "Aprendiz SENA"}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        setActive("Mi perfil");
                        navigate(routes["Mi perfil"]);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#53645A] transition hover:bg-[#EDEFE8]"
                    >
                      <Settings size={18}/> Mi perfil
                      <spacer />
                    </button>

                    <button
                      type="button"
                      onClick={onLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut size={18}/> Cerrar sesión
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] px-5 py-8 md:px-10 md:py-10">
          {active === "Inicio" ? (
            <>
              <section className="animate-fade-up mb-9">
                <p className="mb-2 text-xs font-semibold text-sema-muted">{fechaEncabezado.toUpperCase()} · UN NUEVO COMIENZO</p>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-[42px] leading-tight tracking-tight text-sema-forest md:text-[54px]">Hola{nombreCorto ? `, ${nombreCorto}` : ""}. <br className="sm:hidden"/>Qué bueno tenerte <span className="italic text-sema-green">aquí.</span></h2>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#858B83]">Este espacio es tuyo. Respira, reconoce cómo te sientes y recuerda que no tienes que tenerlo todo resuelto hoy.</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-[#789B82]/20 bg-[#E8EEE5] px-4 py-2.5 text-[11px] font-bold text-[#55745D]">
                    <ShieldCheck size={15}/> Tu espacio seguro
                  </div>
                </div>
              </section>

              <section className="relative mb-7 overflow-hidden rounded-[30px] bg-sema-forest p-7 text-white shadow-xl shadow-sema-forest/10 md:p-10">
                <div className="absolute -right-16 -top-32 h-80 w-80 rounded-full border border-white/10"/>
                <div className="absolute -right-5 -top-20 h-64 w-64 rounded-full border border-white/10"/>
                <div className="absolute -bottom-32 right-[20%] h-64 w-64 rounded-full bg-[#789B82]/20 blur-3xl"/>
                <div className="relative z-10 max-w-xl">
                  <div className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[2px] text-[#B6CDB8]">
                    <Sparkles size={14}/> Un momento para ti
                  </div>
                  <h3 className="font-display text-3xl leading-tight md:text-[40px]">¿Cómo está tu mundo <span className="italic text-[#B6CDB8]">interior</span> hoy?</h3>
                  <p className="mt-3 max-w-md text-xs leading-relaxed text-white/60 md:text-sm">No hay respuestas correctas. Escucharte es el primer paso para cuidarte.</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {[
                      ["😊","Muy bien"],["🙂","Bien"],["😐","Normal"],["😔","Un poco bajo"],["😣","Difícil"]
                    ].map(([emoji, label]) => (
                      <button key={label} onClick={() => setMood(label)} className={`rounded-2xl border px-4 py-3 text-left transition-all ${mood === label ? "border-[#D8D0EF] bg-[#D8D0EF]/20" : "border-white/15 bg-white/[0.06] hover:border-white/40 hover:bg-white/10"}`}>
                        <span className="block text-xl">{emoji}</span>
                        <span className="mt-1 block text-[10px] font-semibold text-white/80">{label}</span>
                      </button>
                    ))}
                  </div>
                  {mood && <p className="mt-4 text-xs text-[#D8D0EF]">Seleccionaste: {mood}. Recuerda que reconocer tus emociones también es cuidarte.</p>}
                </div>
                <div className="pointer-events-none absolute bottom-5 right-8 hidden h-44 w-44 items-center justify-center rounded-full border border-white/10 md:flex">
                  <div className="h-32 w-32 rounded-full border border-white/15"/>
                  <div className="absolute h-20 w-20 rounded-full bg-[#789B82]/30 blur-xl"/>
                  <Leaf className="absolute text-[#C3D5C0]" size={48} strokeWidth={1}/>
                </div>
              </section>

              <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="glass-card rounded-[25px] p-5">
                  <div className="flex items-center justify-between">
                    <span className="section-label">BIENESTAR</span>
                    <div className="rounded-xl bg-[#E5EEE3] p-2 text-[#64876B]"><Heart size={17}/></div>
                  </div>
                  <p className="mt-5 font-display text-3xl text-sema-forest">Tu espacio</p>
                  <p className="mt-1 text-[11px] text-sema-muted">Un lugar para escucharte.</p>
                </div>
                <div className="glass-card rounded-[25px] p-5">
                  <div className="flex items-center justify-between">
                    <span className="section-label">ACOMPAÑAMIENTO</span>
                    <div className="rounded-xl bg-[#EAE5F5] p-2 text-[#8271A8]"><Users size={17}/></div>
                  </div>
                  <p className="mt-5 font-display text-3xl text-sema-forest">A tu lado</p>
                  <p className="mt-1 text-[11px] text-sema-muted">Puedes buscar apoyo cuando lo necesites.</p>
                </div>
                <div className="glass-card rounded-[25px] p-5">
                  <div className="flex items-center justify-between">
                    <span className="section-label">PROGRESO</span>
                    <div className="rounded-xl bg-[#F3EADF] p-2 text-[#B58C5C]"><Activity size={17}/></div>
                  </div>
                  <p className="mt-5 font-display text-3xl text-sema-forest">Paso a paso</p>
                  <p className="mt-1 text-[11px] text-sema-muted">Cada pequeño avance cuenta.</p>
                </div>
              </section>

              <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.3fr_0.7fr]">
                <div className="glass-card rounded-[28px] p-6 md:p-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="section-label">TU RINCÓN PERSONAL</p>
                      <h3 className="mt-2 font-display text-2xl text-sema-forest">Cuida de ti, sin prisa.</h3>
                    </div>
                    <div className="rounded-2xl bg-[#E9EEE5] p-3 text-sema-green"><Leaf size={21}/></div>
                  </div>
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button onClick={() => navigate("/diario")} className="group flex items-center gap-4 rounded-2xl bg-[#EDF0E9] p-4 text-left transition hover:bg-[#E2E9DE]">
                      <div className="rounded-xl bg-white p-3 text-[#64876B]"><Leaf size={20}/></div>
                      <div className="flex-1"><p className="text-xs font-bold text-sema-forest">Escribe lo que sientes</p><p className="mt-1 text-[10px] text-sema-muted">Diario emocional</p></div>
                      <ArrowUpRight size={16} className="text-sema-green transition group-hover:-translate-y-1 group-hover:translate-x-1"/>
                    </button>
                    <button onClick={() => navigate("/meditacion")} className="group flex items-center gap-4 rounded-2xl bg-[#EAF1E9] p-4 text-left transition hover:bg-[#DFEADF]">
                      <div className="rounded-xl bg-white p-3 text-[#64876B]"><Wind size={20}/></div>
                      <div className="flex-1"><p className="text-xs font-bold text-sema-forest">Regálate una pausa</p><p className="mt-1 text-[10px] text-sema-muted">Meditación y respiración</p></div>
                      <ArrowUpRight size={16} className="text-[#64876B] transition group-hover:-translate-y-1 group-hover:translate-x-1"/>
                    </button>                    <button onClick={() => navigate("/seguimiento")} className="group flex items-center gap-4 rounded-2xl bg-[#EFECF5] p-4 text-left transition hover:bg-[#E5DFF0]">
                      <div className="rounded-xl bg-white p-3 text-[#8271A8]"><Activity size={20}/></div>
                      <div className="flex-1"><p className="text-xs font-bold text-sema-forest">Observa tu avance</p><p className="mt-1 text-[10px] text-sema-muted">Mi progreso</p></div>
                      <ArrowUpRight size={16} className="text-[#8271A8] transition group-hover:-translate-y-1 group-hover:translate-x-1"/>
                    </button>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[28px] bg-[#E6DED1] p-6 md:p-7">
                  <div className="absolute -bottom-12 -right-8 h-40 w-40 rounded-full border-[25px] border-white/20"/>
                  <p className="section-label">RECUERDA</p>
                  <h3 className="relative mt-5 max-w-[240px] font-display text-[29px] leading-tight text-[#4C4A3D]">No tienes que poder con todo.</h3>
                  <p className="relative mt-3 max-w-[220px] text-xs leading-relaxed text-[#777263]">Pedir ayuda también es una forma de valentía.</p>
                  <div className="relative mt-7 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[1.5px] text-[#69745E]">
                    <Heart size={14}/> SEMA · CONTIGO
                  </div>
                </div>
              </section>
            </>
          ) : (
            <section className="animate-fade-up flex min-h-[65vh] flex-col items-center justify-center text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-[28px] bg-[#E5EEE3] text-sema-forest">
                <Sparkles size={32}/>
              </div>
              <p className="section-label">TU ESPACIO SEMA</p>
              <h2 className="mt-3 font-display text-4xl text-sema-forest">{active}</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-sema-muted">Esta sección tendrá su propia experiencia y estará conectada con las funcionalidades reales de SEMA.</p>
              <button onClick={() => setActive("Inicio")} className="mt-7 rounded-full bg-sema-forest px-6 py-3 text-xs font-bold text-white transition hover:bg-sema-green">Volver al inicio</button>
            </section>
          )}

          <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#142D27]/10 py-6 text-[10px] text-sema-muted">
            <span>© 2026 SEMA · Comunicación que sana.</span>
            <span className="flex items-center gap-1"><Heart size={11}/> Un espacio para ti.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;











