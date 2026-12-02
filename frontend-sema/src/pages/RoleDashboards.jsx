import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Activity, ArrowLeft, ArrowRight, Bell, CalendarDays, ChartNoAxesCombined,
  CheckCircle2, ChevronDown, ClipboardList, Heart, LayoutDashboard,
  LogOut, Menu, MessageCircle, Search, Settings, ShieldCheck, Stethoscope,
  UserRound, Users, X, Plus, GraduationCap, LockKeyhole
} from "lucide-react";

import { cerrarSesion } from "../services/auth";

const logo = "/assets/logo.png";

function Brand({ small = false }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <img src={logo} alt="SEMA" className={small ? "h-10 w-10 rounded-2xl object-contain" : "h-12 w-12 rounded-2xl object-contain"} />
      <div>
        <p className="font-bold tracking-tight text-[#142D27]">SEMA</p>
        <p className="text-[10px] tracking-wide text-[#858B83]">Comunicación que sana</p>
      </div>
    </Link>
  );
}

function Sidebar({ role, active, setActive, open, setOpen, navigate, isSuperAdmin, onLogout }) {
  const admin = role === "admin";
  const items = admin
    ? [
        { id: "resumen", label: "Resumen general", icon: LayoutDashboard },
        { id: "psicologos", label: "Psicólogos", icon: Stethoscope },
        { id: "estudiantes", label: "Aprendices", icon: GraduationCap },
        { id: "administradores", label: "Administradores", icon: ShieldCheck, superOnly: true }
      ]
    : [
        { id: "resumen", label: "Mi panel", icon: LayoutDashboard },
        { id: "pacientes", label: "Mis pacientes", icon: Users },
        { id: "citas", label: "Mis citas", icon: CalendarDays },
        { id: "mensajes", label: "Mensajes", icon: MessageCircle }
      ];


  const destinations = admin
    ? {
        resumen: "/dashboard-admin",
        psicologos: "/gestion-psicologos",
        estudiantes: "/gestion-aprendices",
        administradores: "/gestion-administradores"
      }
    : {
        resumen: "/dashboard-psicologo",
        pacientes: "/pacientes",
        citas: "/citas-psicologo",
        mensajes: "/chat"
      };
  return (
    <>
      {open && <button aria-label="Cerrar menú" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-[#142D27]/30 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col border-r border-[#E7E5DC] bg-[#FAF9F5] px-5 py-7 transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between">
          <Brand />
          <button onClick={() => setOpen(false)} className="rounded-xl p-2 text-[#858B83] hover:bg-[#EEECE4] lg:hidden"><X size={19}/></button>
        </div>
        <div className="mt-10">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-[#A0A49B]">{admin ? "Administración" : "Espacio profesional"}</p>
          <nav className="space-y-1">
            {items.map(item => {
              const Icon = item.icon;
              if (item.superOnly && !isSuperAdmin) return null;
              return (
                <button key={item.id} onClick={() => { setActive(item.id); setOpen(false); navigate(destinations[item.id]); }} className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-medium transition ${active === item.id ? "bg-[#E7EEE6] text-[#28513E]" : "text-[#737B72] hover:bg-[#F0EFE9] hover:text-[#253D31]"}`}>
                  <Icon size={18}/>{item.label}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto rounded-3xl bg-[#EAEFE7] p-4">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#52765D]"><Heart size={17}/></div>
          <p className="text-sm font-semibold text-[#294535]">Un espacio para cuidar</p>
          <p className="mt-1 text-xs leading-5 text-[#758477]">Cada conversación puede ser el comienzo de algo mejor.</p>
        </div>
        <button onClick={onLogout} className="mt-5 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm text-[#858B83] hover:bg-[#F0EFE9]"><LogOut size={17}/> Cerrar sesión</button>
      </aside>
    </>
  );
}

function Header({ title, subtitle, setOpen }) {
  return (
    <header className="mb-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button onClick={() => setOpen(true)} className="rounded-xl border border-[#E7E5DC] bg-white p-2.5 text-[#52675A] lg:hidden"><Menu size={19}/></button>
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[.16em] text-[#91A18F]">SEMA / Espacio de trabajo</p>
          <h1 className="font-serif text-3xl text-[#20372B] md:text-4xl">{title}</h1>
          <p className="mt-1 text-sm text-[#858B83]">{subtitle}</p>
        </div>
      </div>
      <button className="relative rounded-2xl border border-[#E7E5DC] bg-white p-3 text-[#647568] transition hover:bg-[#F4F0E8]" aria-label="Notificaciones">
        <Bell size={19}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#A9BDA9]"/>
      </button>
    </header>
  );
}

function EmptyState({ icon: Icon = ClipboardList, title, description }) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#DADFD5] bg-[#FBFAF6] px-6 py-12 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0E8] text-[#65836B]"><Icon size={25}/></div>
      <h3 className="font-semibold text-[#314638]">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-[#858B83]">{description}</p>
    </div>
  );
}

function StatCard({ icon: Icon, label, note }) {
  return (
    <div className="rounded-3xl border border-[#E9E7DE] bg-white p-5 shadow-[0_8px_30px_rgba(30,50,35,.03)]">
      <div className="mb-5 flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EDF1E9] text-[#66816A]"><Icon size={20}/></span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A1A69B]">En conexión</span>
      </div>
      <p className="text-3xl font-semibold text-[#263B2E]">—</p>
      <p className="mt-1 text-sm font-medium text-[#5F6D60]">{label}</p>
      <p className="mt-2 text-xs text-[#9A9F95]">{note}</p>
    </div>
  );
}

function AdminContent({ active }) {
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  if (active === "resumen") return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={GraduationCap} label="Aprendices registrados" note="Información de la plataforma"/>
        <StatCard icon={Stethoscope} label="Psicólogos activos" note="Profesionales registrados"/>
        <StatCard icon={CalendarDays} label="Citas registradas" note="Actividad de acompañamiento"/>
      </div>
      <div className="mt-6 rounded-3xl border border-[#E9E7DE] bg-white p-6">
        <div className="mb-5 flex items-center gap-3"><ChartNoAxesCombined className="text-[#789B82]"/><h2 className="font-semibold text-[#314638]">Actividad institucional</h2></div>
        <EmptyState icon={Activity} title="Resumen pendiente de conexión" description="Aquí se visualizarán los indicadores y la actividad institucional cuando conectemos las estadísticas del backend."/>
      </div>
    </>
  );

  if (active === "psicologos") return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-lg font-semibold text-[#314638]">Directorio de profesionales</h2><p className="text-sm text-[#858B83]">Administración de las cuentas de psicología.</p></div>
        <button onClick={() => setNotice("El formulario de creación se habilitará al conectar el servicio administrativo.")} className="flex items-center gap-2 rounded-xl bg-[#315D45] px-4 py-3 text-sm font-semibold text-white hover:bg-[#254A36]"><Plus size={17}/> Nuevo psicólogo</button>
      </div>
      <div className="rounded-2xl border border-[#E9E7DE] bg-white p-3"><div className="flex items-center gap-3 px-2"><Search size={18} className="text-[#98A194]"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar psicólogo..." className="w-full bg-transparent py-2 text-sm outline-none"/></div></div>
      <EmptyState icon={Stethoscope} title="Directorio listo para conectar" description="Aquí aparecerán los psicólogos registrados, su especialidad, estado de cuenta y acciones de administración."/>
      {notice && <p className="rounded-xl bg-[#EEF2E9] p-3 text-sm text-[#49634D]">{notice}</p>}
    </div>
  );

  if (active === "estudiantes") return (
    <div className="space-y-5">
      <div><h2 className="text-lg font-semibold text-[#314638]">Directorio de aprendices</h2><p className="text-sm text-[#858B83]">Consulta y administración de usuarios de SEMA.</p></div>
      <div className="rounded-2xl border border-[#E9E7DE] bg-white p-3"><div className="flex items-center gap-3 px-2"><Search size={18} className="text-[#98A194]"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por nombre, correo o ficha..." className="w-full bg-transparent py-2 text-sm outline-none"/></div></div>
      <EmptyState icon={Users} title="Aún no hay resultados para mostrar" description="La lista de aprendices y sus datos de ficha se cargarán desde el backend."/>
    </div>
  );

  return (
    <div className="space-y-5">
      <div><h2 className="text-lg font-semibold text-[#314638]">Administradores SENA</h2><p className="text-sm text-[#858B83]">Gestión reservada al superadministrador.</p></div>
      <div className="rounded-2xl border border-[#E9E7DE] bg-[#F7F5EF] p-4 text-sm text-[#6F796D]"><LockKeyhole size={17} className="mr-2 inline-block"/> Esta sección requiere el rol de superadministrador.</div>
      <EmptyState icon={ShieldCheck} title="Gestión de administradores" description="Aquí se podrán consultar y crear cuentas administrativas autorizadas."/>
    </div>
  );
}

function PsychContent({ active }) {
  const [query, setQuery] = useState("");

  if (active === "resumen") return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={Users} label="Mis pacientes" note="Personas en acompañamiento"/>
        <StatCard icon={CalendarDays} label="Citas próximas" note="Agenda profesional"/>
        <StatCard icon={MessageCircle} label="Conversaciones" note="Mensajes y chats"/>
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-[1.3fr_.7fr]">
        <div className="rounded-3xl border border-[#E9E7DE] bg-white p-6">
          <h2 className="mb-5 font-semibold text-[#314638]">Actividad reciente</h2>
          <EmptyState icon={Activity} title="Tu actividad aparecerá aquí" description="Al conectar los servicios, podrás consultar las novedades de tus pacientes y tu agenda."/>
        </div>
        <div className="rounded-3xl bg-[#E9EFE6] p-6">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#66816A]"><Heart size={20}/></div>
          <h2 className="font-serif text-2xl text-[#294535]">Acompañar también es escuchar.</h2>
          <p className="mt-3 text-sm leading-6 text-[#708071]">Este espacio reúne las herramientas para acompañar los procesos de bienestar de los aprendices.</p>
        </div>
      </div>
    </>
  );

  if (active === "pacientes") return (
    <div className="space-y-5">
      <div><h2 className="text-lg font-semibold text-[#314638]">Mis pacientes</h2><p className="text-sm text-[#858B83]">Estudiantes con los que tienes conversaciones activas.</p></div>
      <div className="rounded-2xl border border-[#E9E7DE] bg-white p-3"><div className="flex items-center gap-3 px-2"><Search size={18} className="text-[#98A194]"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por nombre o correo..." className="w-full bg-transparent py-2 text-sm outline-none"/></div></div>
      <EmptyState icon={Users} title="Tus pacientes aparecerán aquí" description="La lista mostrará nombre, correo, fotografía, última actividad y accesos a chat y seguimiento."/>
    </div>
  );

  if (active === "citas") return <EmptyState icon={CalendarDays} title="Agenda profesional" description="Aquí podrás consultar las citas, sus horarios y su estado."/>;

  return <EmptyState icon={MessageCircle} title="Tus conversaciones" description="Aquí estará disponible el acceso a los chats con los aprendices." />;
}

export default function RoleDashboards({ role = "psychologist" }) {
  const admin = role === "admin";
  const navigate = useNavigate();
  const onLogout = () => {
    cerrarSesion();
    navigate("/login", { replace: true });
  };
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  let storedUser = null;

  try {
    storedUser = JSON.parse(localStorage.getItem("sema_user") || "null");
  } catch {
    storedUser = null;
  }

  const isSuperAdmin = admin && storedUser?.rol === "super_administrador";

  const routeActive = admin
    ? {
        "/dashboard-admin": "resumen",
        "/gestion-psicologos": "psicologos",
        "/gestion-aprendices": "estudiantes",
        "/gestion-administradores": "administradores"
      }
    : {
        "/dashboard-psicologo": "resumen",
        "/pacientes": "pacientes",
        "/citas-psicologo": "citas",
        "/chat": "mensajes"
      };

  const active = routeActive[location.pathname] || "resumen";

  useEffect(() => {
    if (
      admin &&
      location.pathname === "/gestion-administradores" &&
      !isSuperAdmin
    ) {
      navigate("/dashboard-admin", { replace: true });
    }
  }, [admin, location.pathname, isSuperAdmin, navigate]);
  const titles = admin
    ? { resumen: ["Gestión institucional", "Supervisa los recursos y la actividad de SEMA."], psicologos: ["Psicólogos", "Gestiona las cuentas de los profesionales."], estudiantes: ["Aprendices", "Consulta el directorio de estudiantes."], administradores: ["Administradores", "Cuentas de gestión institucional."] }
    : { resumen: ["Tu espacio profesional", "Un lugar para organizar y acompañar procesos."], pacientes: ["Mis pacientes", "Consulta tus conversaciones activas."], citas: ["Mis citas", "Organiza tus espacios de acompañamiento."], mensajes: ["Mensajes", "Mantén el contacto con tus pacientes."] };
  const [title, subtitle] = titles[active] || titles.resumen;

  return (
    <div className="min-h-screen bg-[#F4F3ED] lg:flex">
      <Sidebar role={admin ? "admin" : "psychologist"} active={active} setActive={() => {}} open={menuOpen} setOpen={setMenuOpen} navigate={navigate} isSuperAdmin={isSuperAdmin} onLogout={onLogout}/>
      <main className="min-w-0 flex-1 px-5 py-7 md:px-9 lg:px-12">
        <Header title={title} subtitle={subtitle} setOpen={setMenuOpen}/>
        {admin ? <AdminContent active={active}/> : <PsychContent active={active}/>}
        <footer className="mt-12 border-t border-[#E5E4DB] py-5 text-center text-xs text-[#A0A49B]">SEMA · Comunicación que sana</footer>
      </main>
    </div>
  );
}




