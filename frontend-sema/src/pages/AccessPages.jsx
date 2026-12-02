import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { iniciarSesionAprendiz, iniciarSesionPsicologo, registrarAprendiz } from "../services/auth";
import {
  ArrowLeft, ArrowUpRight, Eye, EyeOff, Heart, ShieldCheck,
  Sparkles, LockKeyhole, Mail, UserRound, GraduationCap,
  CheckCircle2, Leaf
} from "lucide-react";

const C = {
  forest: "#142D27",
  green: "#789B82",
  sage: "#A9BDA9",
  lavender: "#D8D0EF",
  cream: "#F4F0E8",
  muted: "#858B83"
};

function Brand({ light = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-3">
      <img src="/assets/logo.png" alt="SEMA" className="h-12 w-12 rounded-2xl object-contain" />
      <span>
        <strong className={`block text-xl font-extrabold tracking-[.16em] ${light ? "text-white" : "text-[#142D27]"}`}>SEMA</strong>
        <small className={`text-[10px] ${light ? "text-white/60" : "text-[#858B83]"}`}>Comunicación que sana</small>
      </span>
    </Link>
  );
}

function Field({ label, icon: Icon, children, hint }) {
  return (
    <div className="space-y-2">
      <label className="block text-[11px] font-bold tracking-wide text-[#34483D]">{label}</label>
      <div className="flex min-h-[52px] items-center gap-3 rounded-xl border border-[#142D27]/10 bg-white px-4 transition focus-within:border-[#789B82] focus-within:ring-4 focus-within:ring-[#789B82]/10">
        {Icon && <Icon size={17} className="shrink-0 text-[#789B82]" />}
        {children}
      </div>
      {hint && <p className="text-[10px] leading-5 text-[#858B83]">{hint}</p>}
    </div>
  );
}

function PasswordField({ label, value, onChange, placeholder, minLength }) {
  const [visible, setVisible] = useState(false);
  return (
    <Field label={label} icon={LockKeyhole}>
      <input
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        minLength={minLength}
        required
        className="w-full min-w-0 bg-transparent py-3 text-sm text-[#142D27] outline-none placeholder:text-[#A4A79F]"
      />
      <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"} className="shrink-0 text-[#858B83] hover:text-[#142D27]">
        {visible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </Field>
  );
}

function SidePanel({ mode }) {
  const content = {
    login: {
      tag: "QUÉ BUENO TENERTE DE VUELTA",
      title: <>Un espacio para <em className="text-[#D8D0EF]">volver a ti.</em></>,
      description: "Tu proceso merece continuidad. Aquí puedes retomar tu camino, a tu propio ritmo.",
      items: ["Un espacio personal y privado", "Acompañamiento profesional", "Herramientas para tu bienestar", "Un lugar donde puedes ser tú"]
    },
    register: {
      tag: "UN NUEVO COMIENZO",
      title: <>Tu bienestar también merece un <em className="text-[#D8D0EF]">comienzo.</em></>,
      description: "Crea tu espacio en SEMA y encuentra herramientas para cuidar de ti durante tu proceso de formación.",
      items: ["Un espacio libre de juicios", "Comunidad de apoyo", "Psicólogos disponibles", "Herramientas para conocerte mejor"]
    },
    recovery: {
      tag: "RECUPERACIÓN DE ACCESO",
      title: <>Volver a entrar también es parte de <em className="text-[#D8D0EF]">cuidarte.</em></>,
      description: "A veces necesitamos recuperar el camino. Te ayudaremos a continuar cuando la recuperación esté habilitada.",
      items: ["Cuidado de tu información", "Proceso sencillo", "Acompañamiento seguro", "SEMA está aquí para ti"]
    }
  }[mode];

  return (
    <aside className="relative hidden min-h-screen overflow-hidden bg-[#142D27] px-12 py-10 text-white lg:flex lg:w-[46%] lg:flex-col lg:justify-between xl:px-16">
      <div className="pointer-events-none absolute -right-40 top-20 h-[560px] w-[560px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 top-40 h-[400px] w-[400px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-48 -left-36 h-[450px] w-[450px] rounded-full bg-[#789B82]/10 blur-3xl" />
      <div className="relative z-10"><Brand light /></div>

      <div className="relative z-10 max-w-[540px] py-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[9px] font-bold tracking-[.18em] text-[#D8D0EF]">
          <span className="h-2 w-2 rounded-full bg-[#A9BDA9]" /> {content.tag}
        </span>
        <h1 className="mt-9 font-serif text-5xl leading-[1.12] xl:text-6xl">{content.title}</h1>
        <p className="mt-7 max-w-md text-sm leading-7 text-white/65">{content.description}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {content.items.map((item) => (
            <div key={item} className="flex items-center gap-3 text-xs text-white/75">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/10 text-[#D8D0EF]"><CheckCircle2 size={15} /></span>
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-3 border-t border-white/10 pt-6 text-[10px] text-white/45">
        <Heart size={14} className="text-[#D8D0EF]" /> Un paso a la vez. Tu proceso, tu ritmo.
      </div>
    </aside>
  );
}

function MobileBrand() {
  return <div className="mb-8 lg:hidden"><Brand /></div>;
}

function Notice({ children, type = "info" }) {
  if (!children) return null;
  return (
    <div role="status" className={`mt-5 rounded-xl border p-4 text-xs leading-6 ${type === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-[#789B82]/20 bg-[#E8EEE5] text-[#385B43]"}`}>
      {children}
    </div>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [tipoAcceso, setTipoAcceso] = useState("aprendiz");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!email.trim() || !password) {
      setError("Ingresa tu correo electrónico y contraseña.");
      return;
    }

    try {
      setLoading(true);

      const datos = { email: email.trim(), password };
      const respuesta = tipoAcceso === "psicologo"
        ? await iniciarSesionPsicologo(datos, remember)
        : await iniciarSesionAprendiz(datos, remember);

      const rol = respuesta.rol || respuesta.tipo;

      if (rol === "psicologo") {
        navigate("/dashboard-psicologo", { replace: true });
      } else if (rol === "usuario") {
        navigate("/dashboard", { replace: true });
      } else {
        setError("Tu cuenta no tiene un rol válido para este acceso.");
      }
    } catch (err) {
      setError(
        err.response?.data?.mensaje ||
        err.response?.data?.error ||
        "No fue posible iniciar sesión. Verifica tus credenciales o intenta nuevamente."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#E8EEE5] p-1">
        <button type="button" onClick={() => setTipoAcceso("aprendiz")} className={`rounded-lg px-3 py-3 text-xs font-bold transition ${tipoAcceso === "aprendiz" ? "bg-white text-[#142D27] shadow-sm" : "text-[#858B83]"}`}>
          Aprendiz
        </button>
        <button type="button" onClick={() => setTipoAcceso("psicologo")} className={`rounded-lg px-3 py-3 text-xs font-bold transition ${tipoAcceso === "psicologo" ? "bg-white text-[#142D27] shadow-sm" : "text-[#858B83]"}`}>
          Psicólogo
        </button>
      </div>
      <Field label="Correo electrónico" icon={Mail}>
        <input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="correo@ejemplo.com" required className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#A4A79F]" />
      </Field>
      <PasswordField label="Contraseña" value={password} onChange={e => setPassword(e.target.value)} placeholder="Ingresa tu contraseña" />
      <div className="flex flex-wrap items-center justify-between gap-3 text-[11px]">
        <label className="flex cursor-pointer items-center gap-2 text-[#69766C]">
          <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="h-4 w-4 accent-[#142D27]" />
          Recordarme
        </label>
        <Link to="/recuperar" className="font-bold text-[#52765D] hover:underline">¿Olvidaste tu contraseña?</Link>
      </div>
      {error && <Notice type="error">{error}</Notice>}
      {notice && <Notice>{notice}</Notice>}
      <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#142D27] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#244B3D]">
        {loading ? "Validando acceso..." : "Iniciar sesión"} {!loading && <ArrowUpRight size={17} />}
      </button>
    </form>
  );
}

function RegisterForm() {
  const [form, setForm] = useState({
    nombre: "", documento: "", correo: "", telefono: "", ciudad: "",
    fecha: "", genero: "", numeroFicha: "", programaFormacion: "",
    password: "", confirmPassword: "", terms: false
  });
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const update = (key) => (e) => setForm(old => ({ ...old, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!form.nombre.trim() || !form.documento.trim() || !form.correo.trim() || !form.numeroFicha.trim() || !form.programaFormacion.trim()) {
      setError("Completa los campos obligatorios marcados con *.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }
    if (form.password.length < 6) {
      setError("La contraseña debe tener mínimo 6 caracteres.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    if (!form.terms) {
      setError("Debes aceptar los términos y condiciones.");
      return;
    }

    try {
      setLoading(true);
      await registrarAprendiz(form);
      setNotice("¡Tu cuenta fue creada correctamente! Ya puedes iniciar sesión.");
      setForm(old => ({
        ...old,
        password: "",
        confirmPassword: "",
      }));
    } catch (err) {
      setError(
        err.response?.data?.mensaje ||
        err.response?.data?.error ||
        "No fue posible crear tu cuenta. Revisa tus datos e inténtalo nuevamente."
      );
    } finally {
      setLoading(false);
    }
  }

  const textInput = (key, label, placeholder, required = false, type = "text", icon = null, hint = null) => (
    <Field label={`${label}${required ? " *" : ""}`} icon={icon} hint={hint}>
      <input type={type} value={form[key]} onChange={update(key)} placeholder={placeholder} required={required} className="w-full min-w-0 bg-transparent py-3 text-sm outline-none placeholder:text-[#A4A79F]" />
    </Field>
  );

  return (
    <form onSubmit={submit} className="mt-7 space-y-7">
      <section>
        <div className="mb-4 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8EEE5] text-[#52765D]"><UserRound size={17} /></span>
          <div><h3 className="text-sm font-bold text-[#142D27]">Información personal</h3><p className="text-[10px] text-[#858B83]">Cuéntanos un poco sobre ti</p></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">{textInput("nombre", "Nombre completo", "Ej. Ana Pérez", true, "text", UserRound)}</div>
          {textInput("documento", "Documento de identidad", "Ej. 10203040", true)}
          {textInput("correo", "Correo electrónico", "correo@ejemplo.com", true, "email", Mail)}
          {textInput("telefono", "Teléfono", "Ej. 3001234567", false, "tel")}
          {textInput("ciudad", "Ciudad", "Ej. Garzón")}
          {textInput("fecha", "Fecha de nacimiento", "", false, "date")}
          <Field label="Género">
            <select value={form.genero} onChange={update("genero")} className="w-full bg-transparent py-3 text-sm text-[#34483D] outline-none">
              <option value="">Selecciona</option><option>Masculino</option><option>Femenino</option><option>Otro</option><option>Prefiero no decirlo</option>
            </select>
          </Field>
        </div>
      </section>

      <section className="border-t border-[#142D27]/10 pt-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#EDE9F6] text-[#766A9A]"><GraduationCap size={18} /></span>
          <div><h3 className="text-sm font-bold text-[#142D27]">Información SENA</h3><p className="text-[10px] text-[#858B83]">Datos de tu formación</p></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {textInput("numeroFicha", "Número de ficha", "Ej. 3229944", true, "text", null, "Es el número que te asignó el SENA al matricularte.")}
          {textInput("programaFormacion", "Programa de formación", "Ej. Análisis y Desarrollo de Software", true)}
        </div>
      </section>

      <section className="border-t border-[#142D27]/10 pt-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8EEE5] text-[#52765D]"><LockKeyhole size={17} /></span>
          <div><h3 className="text-sm font-bold text-[#142D27]">Seguridad</h3><p className="text-[10px] text-[#858B83]">Protege tu espacio personal</p></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <PasswordField label="Contraseña *" value={form.password} onChange={update("password")} placeholder="Mínimo 6 caracteres" minLength={6} />
          <PasswordField label="Confirmar contraseña *" value={form.confirmPassword} onChange={update("confirmPassword")} placeholder="Repite tu contraseña" />
        </div>
      </section>

      <label className="flex cursor-pointer items-start gap-3 text-[11px] leading-6 text-[#69766C]">
        <input type="checkbox" checked={form.terms} onChange={update("terms")} className="mt-1 h-4 w-4 shrink-0 accent-[#142D27]" />
        <span>Acepto los términos y condiciones y la política de privacidad de SEMA.</span>
      </label>

      {error && <Notice type="error">{error}</Notice>}
      {notice && <Notice>{notice}</Notice>}
      <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#142D27] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#244B3D]">
        {loading ? "Creando cuenta..." : "Crear mi cuenta"} {!loading && <ArrowUpRight size={17} />}
      </button>
    </form>
  );
}

function RecoveryForm() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }
    setNotice("El correo es válido. El envío de instrucciones estará disponible cuando exista una ruta de recuperación en el backend.");
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">

      <Field label="Correo electrónico" icon={Mail}>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="correo@ejemplo.com" required className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#A4A79F]" />
      </Field>
      {error && <Notice type="error">{error}</Notice>}
      {notice && <Notice>{notice}</Notice>}
      <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#142D27] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#244B3D]">
        Continuar <ArrowUpRight size={17} />
      </button>
    </form>
  );
}

export default function AccessPages() {
  const location = useLocation();
  const mode = location.pathname === "/registro" ? "register" : location.pathname === "/recuperar" ? "recovery" : "login";
  const config = {
    login: { eyebrow: "TU ESPACIO PERSONAL", title: "Qué bueno tenerte de vuelta.", subtitle: "Ingresa a tu espacio y continúa cuidando de ti." },
    register: { eyebrow: "COMIENZA A TU RITMO", title: "Crea tu espacio en SEMA.", subtitle: "Completa tus datos para comenzar tu camino de bienestar." },
    recovery: { eyebrow: "VOLVAMOS A CONECTAR", title: "Recupera tu acceso.", subtitle: "Escribe el correo con el que creaste tu cuenta." }
  }[mode];

  return (
    <main className="min-h-screen bg-[#F4F0E8] lg:flex">
      <SidePanel mode={mode} />
      <section className="flex min-h-screen flex-1 items-start justify-center px-5 py-8 sm:px-10 lg:items-center lg:overflow-y-auto lg:px-12 lg:py-12">
        <div className={`w-full max-w-[590px] ${mode === "register" ? "py-3" : "py-8"}`}>
          <MobileBrand />
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-[11px] font-semibold text-[#858B83] transition hover:text-[#142D27]">
            <ArrowLeft size={15} /> Volver al inicio
          </Link>
          <div className="mb-3 flex items-center gap-2 text-[9px] font-bold tracking-[.2em] text-[#789B82]">
            <Sparkles size={13} /> {config.eyebrow}
          </div>
          <h2 className="font-serif text-4xl leading-tight text-[#142D27] sm:text-5xl">{config.title}</h2>
          <p className="mt-3 text-sm leading-7 text-[#858B83]">{config.subtitle}</p>

          {mode === "login" && <LoginForm />}
          {mode === "register" && <RegisterForm />}
          {mode === "recovery" && <RecoveryForm />}

          <div className="mt-8 border-t border-[#142D27]/10 pt-6 text-center text-xs text-[#858B83]">
            {mode === "login" && <>¿Aún no tienes una cuenta? <Link to="/registro" className="font-bold text-[#52765D] hover:underline">Crear una cuenta</Link></>}
            {mode === "register" && <>¿Ya tienes una cuenta? <Link to="/login" className="font-bold text-[#52765D] hover:underline">Iniciar sesión</Link></>}
            {mode === "recovery" && <>¿Recordaste tu contraseña? <Link to="/login" className="font-bold text-[#52765D] hover:underline">Volver a iniciar sesión</Link></>}
          </div>
          <p className="mt-8 flex items-center justify-center gap-2 text-[10px] text-[#A0A49C]">
            <Heart size={12} className="text-[#789B82]" /> SEMA · Comunicación que sana
          </p>
        </div>
      </section>
    </main>
  );
}



