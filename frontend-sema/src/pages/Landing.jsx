import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, ArrowDown, Heart, ShieldCheck,
  MessageCircle, Activity, CalendarDays, Users, Sparkles,
  Leaf, Menu, X, Brain, Wind, BookHeart
} from "lucide-react";

const features = [
  { icon: MessageCircle, title: "Acompañamiento cercano", text: "Un espacio para conversar, encontrar orientación y sentir que no tienes que resolverlo todo a solas.", color: "bg-[#e0eae0] text-[#52765d]" },
  { icon: Activity, title: "Conoce tus emociones", text: "Registra cómo te sientes y descubre patrones que te ayuden a comprender mejor tu bienestar.", color: "bg-[#e8e1f4] text-[#786c9d]" },
  { icon: CalendarDays, title: "Conecta con profesionales", text: "Encuentra apoyo psicológico y gestiona tus citas desde un mismo lugar.", color: "bg-[#f2e5d9] text-[#a27454]" },
  { icon: Users, title: "Una comunidad que escucha", text: "Comparte experiencias y encuentra compañía en un entorno pensado para el respeto.", color: "bg-[#e0e8e9] text-[#58777a]" },
  { icon: Wind, title: "Pausas que hacen bien", text: "Explora meditaciones y recursos para regalarte unos minutos de calma.", color: "bg-[#e8e1f4] text-[#786c9d]" },
  { icon: BookHeart, title: "Tu proceso, a tu ritmo", text: "Lleva un diario personal y observa tu camino sin compararte con nadie.", color: "bg-[#e0eae0] text-[#52765d]" }
];

const steps = [
  ["01", "Crea tu espacio", "Regístrate y prepara un lugar propio para cuidar de ti."],
  ["02", "Explora lo que necesitas", "Conoce las herramientas y encuentra el tipo de acompañamiento que buscas."],
  ["03", "Avanza a tu manera", "Registra tus emociones, conecta y construye hábitos pequeños."]
];

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const logoClicks = useRef(0);
  const logoClickTimer = useRef(null);

  const handleLogoClick = (e) => {
    e.preventDefault();
    logoClicks.current += 1;

    if (logoClickTimer.current) {
      clearTimeout(logoClickTimer.current);
    }

    if (logoClicks.current >= 3) {
      logoClicks.current = 0;
      navigate("/login-admin");
      return;
    }

    logoClickTimer.current = setTimeout(() => {
      logoClicks.current = 0;
      logoClickTimer.current = null;
    }, 900);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F0E8] text-[#25272B] selection:bg-[#D8D0EF]">
      {/* Navegación */}
      <header className="sticky top-0 z-50 border-b border-[#25272B]/10 bg-[#F4F0E8]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between px-5 md:px-10">
          <a href="#inicio" onClick={handleLogoClick} className="flex items-center gap-3">
            <img src="/assets/logo.png" alt="SEMA" className="h-11 w-11 object-contain" />
            <span className="flex flex-col">
              <strong className="font-[Plus_Jakarta_Sans] text-xl font-extrabold tracking-[.16em] text-[#142D27]">SEMA</strong>
              <small className="text-[10px] text-[#858B83]">Comunicación que sana</small>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            <a href="#proposito" className="text-xs font-semibold text-[#606A61] transition hover:text-[#142D27]">Nuestro propósito</a>
            <a href="#herramientas" className="text-xs font-semibold text-[#606A61] transition hover:text-[#142D27]">Herramientas</a>
            <a href="#camino" className="text-xs font-semibold text-[#606A61] transition hover:text-[#142D27]">Cómo funciona</a>
            <a href="#comunidad" className="text-xs font-semibold text-[#606A61] transition hover:text-[#142D27]">Comunidad</a>
          </nav>

          <div className="hidden items-center gap-6 md:flex">
            <a href="/login" className="text-xs font-bold text-[#606A61] hover:text-[#142D27]">Iniciar sesión</a>
            <a href="/registro" className="flex items-center gap-2 rounded-md bg-[#142D27] px-5 py-3 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#244B3D]">
              Comenzar <ArrowUpRight size={15} />
            </a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="text-[#142D27] lg:hidden" aria-label="Abrir menú">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-[#25272B]/10 bg-[#F4F0E8] px-6 py-7 lg:hidden">
            <a onClick={closeMenu} href="#proposito">Nuestro propósito</a>
            <a onClick={closeMenu} href="#herramientas">Herramientas</a>
            <a onClick={closeMenu} href="#camino">Cómo funciona</a>
            <a onClick={closeMenu} href="#comunidad">Comunidad</a>
            <a onClick={closeMenu} href="/login">Iniciar sesión</a>
            <a onClick={closeMenu} href="/registro" className="font-bold text-[#52765d]">Crear cuenta <ArrowUpRight className="inline" size={16}/></a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="inicio" className="relative isolate overflow-hidden bg-[#142D27] text-[#F4F0E8]">
        <div className="pointer-events-none absolute -right-40 -top-64 h-[700px] w-[700px] rounded-full border border-[#D8D0EF]/10" />
        <div className="pointer-events-none absolute -right-10 -top-44 h-[500px] w-[500px] rounded-full border border-[#D8D0EF]/10" />

        <div className="relative mx-auto grid max-w-[1160px] items-center gap-16 px-5 py-20 md:px-10 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-[#D8D0EF]/25 px-4 py-2 text-[9px] font-bold tracking-[.2em] text-[#D8D0EF]">
              <span className="h-2 w-2 rounded-full bg-[#A9BDA9] shadow-[0_0_0_4px_#A9BDA922]" />
              UN ESPACIO PARA VOLVER A TI
            </div>

            <h1 className="mt-8 font-serif text-6xl leading-[1.04] tracking-tight md:text-7xl xl:text-[82px]">
              No tienes que<br /><em className="text-[#D8D0EF]">poder con todo.</em>
            </h1>

            <p className="mt-7 max-w-[470px] text-sm leading-8 text-[#F4F0E8]/70 md:text-base">
              A veces, el primer paso es encontrar un lugar donde puedas hablar, sentir y simplemente ser. Ese lugar puede empezar aquí.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-7">
              <a href="/registro" className="flex items-center gap-4 rounded bg-[#D8D0EF] px-6 py-4 text-xs font-extrabold text-[#142D27] transition hover:-translate-y-1 hover:bg-[#E6E0F5]">
                Encuentra tu espacio <ArrowUpRight size={17} />
              </a>
              <a href="#proposito" className="flex items-center gap-2 text-xs font-semibold text-white/75 hover:text-white">
                Conoce SEMA <ArrowDown size={15} />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-3 text-[10px] text-white/55">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#A9BDA9]/15 text-[#A9BDA9]"><ShieldCheck size={18}/></span>
              Un entorno creado desde la empatía, el respeto y la confianza.
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] pb-8">
            <div className="h-[390px] overflow-hidden rounded-t-[48%] rounded-b-lg bg-[#D8D0EF] shadow-2xl md:h-[470px]">
              <img src="/assets/hero.jpg" alt="Ilustración de SEMA" className="h-full w-full object-cover" />
            </div>

            <div className="absolute -left-5 bottom-16 flex items-center gap-3 rounded-md bg-[#F4F0E8] p-4 text-[#142D27] shadow-xl md:-left-10">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#D8D0EF] text-[#786c9d]"><Heart size={17} fill="currentColor"/></span>
              <span><b className="block text-[11px]">Tu bienestar importa.</b><small className="text-[9px] text-[#858B83]">Incluso en los días difíciles.</small></span>
            </div>

            <div className="absolute -right-3 top-16 flex items-center gap-3 rounded-md bg-white p-3 text-[#142D27] shadow-xl md:-right-8">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#E8E1F4] text-[#786c9d]"><Sparkles size={17}/></span>
              <span><b className="block text-[11px]">Un paso a la vez</b><small className="text-[9px] text-[#858B83]">Tu proceso, tu ritmo</small></span>
            </div>
          </div>
        </div>

        <div className="flex justify-between border-t border-white/10 px-6 py-4 text-[8px] tracking-[.2em] text-white/40 md:px-10">
          <span>RESPIRA · CONECTA · CRECE</span>
          <span>DESLIZA PARA DESCUBRIR ↓</span>
        </div>
      </section>

      {/* Propósito */}
      <section id="proposito" className="mx-auto grid max-w-[1160px] gap-12 px-5 py-24 md:px-10 lg:grid-cols-[.7fr_1.3fr] lg:py-32">
        <div className="text-[9px] font-bold tracking-[.2em] text-[#798177]">
          <span className="mr-3 font-serif text-base italic text-[#9C8FBA]">01</span> ─ POR QUÉ EXISTIMOS
        </div>
        <div>
          <h2 className="font-serif text-5xl leading-tight text-[#142D27] md:text-6xl">Tu salud emocional<br/>también merece <em className="text-[#8B80AA]">un lugar.</em></h2>
          <div className="mt-8 flex items-end justify-between gap-8">
            <p className="max-w-[570px] text-sm leading-8 text-[#72796F]">
              SEMA nace para acercar el bienestar emocional a los jóvenes. Reunimos orientación, herramientas de autocuidado y comunidad en una experiencia que pone a las personas primero.
            </p>
            <div className="hidden h-24 w-24 shrink-0 flex-col items-center justify-center gap-2 rounded-full border border-[#C9C6B9] text-[#829985] sm:flex">
              <Heart size={20}/><span className="text-center text-[7px] tracking-widest">HECHO CON<br/>EMPATÍA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Herramientas */}
      <section id="herramientas" className="bg-[#EEEBE2] py-24 md:py-32">
        <div className="mx-auto max-w-[1160px] px-5 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="text-[9px] font-bold tracking-[.2em] text-[#798177]"><span className="mr-3 font-serif text-base italic text-[#9C8FBA]">02</span> ─ TU CAJA DE HERRAMIENTAS</div>
              <h2 className="mt-7 font-serif text-5xl leading-tight text-[#142D27] md:text-6xl">Pequeñas herramientas.<br/><em className="text-[#8B80AA]">Grandes posibilidades.</em></h2>
            </div>
            <p className="max-w-[330px] text-sm leading-7 text-[#777E74]">No hay una sola forma de sentirse mejor. Por eso reunimos distintas maneras de acompañarte, para que encuentres la que tenga sentido para ti.</p>
          </div>

          <div className="grid border-l border-t border-[#D8D5CB] sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text, color }, i) => (
              <article key={title} className="group relative min-h-[235px] border-b border-r border-[#D8D5CB] bg-[#F4F0E8]/50 p-7 transition hover:-translate-y-1 hover:bg-[#F8F5ED]">
                <div className={`grid h-11 w-11 place-items-center rounded-xl ${color}`}><Icon size={21}/></div>
                <span className="absolute right-7 top-9 font-serif text-sm italic text-[#A8AAA0]">0{i+1}</span>
                <h3 className="mt-7 font-[Plus_Jakarta_Sans] text-base font-bold text-[#293B31]">{title}</h3>
                <p className="mt-3 max-w-[290px] text-xs leading-7 text-[#82877D]">{text}</p>
                <span className="absolute bottom-0 left-7 h-0.5 w-0 bg-[#789B82] transition-all group-hover:w-12"/>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="camino" className="bg-[#142D27] py-24 text-[#F4F0E8] md:py-32">
        <div className="mx-auto grid max-w-[1160px] gap-14 px-5 md:px-10 lg:grid-cols-2 lg:gap-24">
          <div>
            <div className="text-[9px] font-bold tracking-[.2em] text-[#AEB9AA]"><span className="mr-3 font-serif text-base italic text-[#B8ACD8]">03</span> ─ EMPEZAR ES MÁS SIMPLE DE LO QUE CREES</div>
            <h2 className="mt-7 font-serif text-5xl leading-tight md:text-6xl">No necesitas<br/>tenerlo todo <em className="text-[#D8D0EF]">claro.</em></h2>
            <p className="mt-6 max-w-sm text-sm leading-8 text-white/60">Solo necesitas dar el primer paso. Lo demás lo vamos construyendo contigo.</p>
            <a href="/registro" className="mt-8 inline-flex items-center gap-3 text-xs font-bold text-[#D8D0EF]">Quiero comenzar <ArrowRight size={17}/></a>
          </div>
          <div className="border-t border-white/20">
            {steps.map(([number, title, text]) => (
              <div key={number} className="grid grid-cols-[45px_1fr] gap-5 border-b border-white/20 py-7">
                <span className="font-serif text-xl italic text-[#B8ACD8]">{number}</span>
                <div><h3 className="font-[Plus_Jakarta_Sans] text-base font-bold">{title}</h3><p className="mt-2 text-xs leading-6 text-white/55">{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comunidad */}
      <section id="comunidad" className="px-5 py-20 md:px-10 md:py-28">
        <div className="relative mx-auto grid max-w-[1160px] overflow-hidden rounded-lg bg-[#D8D0EF] px-7 py-14 md:grid-cols-2 md:px-16 md:py-20">
          <div className="relative z-10">
            <div className="text-[9px] font-bold tracking-[.2em] text-[#625B77]"><span className="mr-3 font-serif text-base italic">04</span> ─ NO ESTÁS SOLX EN ESTO</div>
            <h2 className="mt-7 font-serif text-5xl leading-tight text-[#142D27] md:text-6xl">Hay fuerza en<br/><em className="text-[#796F9D]">sentirnos acompañados.</em></h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#68667A]">Un espacio donde las historias se encuentran, las experiencias se respetan y cada persona puede avanzar a su manera.</p>
            <a href="/registro" className="mt-8 inline-flex items-center gap-3 rounded bg-[#142D27] px-6 py-4 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-[#244B3D]">Conoce la comunidad <ArrowUpRight size={17}/></a>
          </div>
          <div className="relative hidden min-h-[300px] items-center justify-center md:flex">
            <div className="absolute h-64 w-64 rounded-full border border-[#514B6E]/20"/>
            <div className="absolute h-80 w-80 rounded-full border border-dashed border-[#514B6E]/20"/>
            <div className="z-10 grid h-28 w-28 place-items-center rounded-full bg-[#F4F0E8] shadow-xl"><img src="/assets/logo.png" alt="" className="h-20 w-20 object-contain"/></div>
            <span className="absolute left-[16%] top-[38%] grid h-14 w-14 place-items-center rounded-full bg-[#5D7E80] text-white"><Brain/></span>
            <span className="absolute right-[12%] top-[38%] grid h-14 w-14 place-items-center rounded-full bg-[#887EAA] text-white"><MessageCircle/></span>
            <span className="absolute left-[47%] top-[3%] grid h-14 w-14 place-items-center rounded-full bg-[#789B82] text-white"><Heart/></span>
            <span className="absolute bottom-[1%] left-[47%] grid h-14 w-14 place-items-center rounded-full bg-[#A98569] text-white"><Leaf/></span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#10251F] px-5 pb-6 pt-16 text-[#F4F0E8] md:px-10">
        <div className="mx-auto grid max-w-[1160px] gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img src="/assets/logo.png" alt="" className="h-11 w-11 object-contain"/>
              <span><strong className="block font-[Plus_Jakarta_Sans] text-xl font-extrabold tracking-[.16em]">SEMA</strong><small className="text-[10px] text-[#A9BDA9]">Comunicación que sana</small></span>
            </div>
            <p className="mt-5 text-xs leading-7 text-white/50">Un espacio para escucharte, acompañarte y recordarte que tu bienestar importa.</p>
          </div>
          <div className="flex flex-col items-start gap-4 text-xs text-white/65">
            <span className="mb-2 text-[9px] font-bold tracking-[.2em] text-[#A9BDA9]">EXPLORA</span>
            <a href="#proposito">Nuestro propósito</a><a href="#herramientas">Herramientas</a><a href="#camino">Cómo funciona</a>
          </div>
          <div className="flex flex-col items-start gap-4 text-xs text-white/65">
            <span className="mb-2 text-[9px] font-bold tracking-[.2em] text-[#A9BDA9]">TU ESPACIO</span>
            <a href="/login">Iniciar sesión</a><a href="/registro">Crear cuenta</a>
          </div>
          <div>
            <span className="text-[9px] font-bold tracking-[.2em] text-[#A9BDA9]">UNA IDEA QUE NOS MUEVE</span>
            <p className="mt-3 font-serif text-3xl">La comunicación<br/><em className="text-[#D8D0EF]">también sana.</em></p>
            <Heart className="mt-4 text-[#A9BDA9]" size={19}/>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1160px] flex-wrap justify-between gap-3 border-t border-white/15 pt-5 text-[8px] tracking-[.13em] text-white/40">
          <span>© {new Date().getFullYear()} SEMA · Comunicación que sana.</span>
          <span>HECHO CON CUIDADO, PARA PERSONAS.</span>
        </div>
      </footer>
    </main>
  );
}


