import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { iniciarSesionAdmin } from "../services/auth";

export default function AdminLogin() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Completa tu correo y contraseña.");
      return;
    }

    try {
      setLoading(true);

      const respuesta = await iniciarSesionAdmin({
        email: email.trim(),
        password,
      });

      const rol = respuesta.rol || respuesta.tipo;

      if (rol === "administrador_sena" || rol === "super_administrador") {
        navigate("/dashboard-admin", { replace: true });
      } else {
        setMessage("Esta cuenta no tiene permisos administrativos.");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.mensaje ||
        error.response?.data?.error ||
        "No fue posible iniciar sesión. Verifica tus credenciales."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-[#F4F0E8] lg:grid-cols-[1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-[#142D27] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 top-20 h-80 w-80 rounded-full border border-white/10"/>
        <div className="absolute -bottom-36 -left-24 h-[480px] w-[480px] rounded-full border border-white/10"/>
        <Link to="/" className="relative flex items-center gap-3">
          <img src="/assets/logo.png" alt="SEMA" className="h-14 w-14 rounded-2xl bg-white object-contain p-1"/>
          <div><p className="font-bold">SEMA</p><p className="text-xs text-white/60">Comunicación que sana</p></div>
        </Link>
        <div className="relative max-w-lg">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-[#D8D0EF]"><ShieldCheck size={15}/> Espacio institucional</span>
          <h1 className="font-serif text-5xl leading-tight">Cuidar también requiere organización.</h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/65">Acceso exclusivo para el equipo administrativo encargado de acompañar y gestionar la plataforma.</p>
        </div>
        <p className="relative text-xs text-white/45">SEMA · Comunicación que sana</p>
      </section>

      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-12 inline-flex items-center gap-2 text-sm text-[#718073] hover:text-[#315D45]"><ArrowLeft size={16}/> Volver al inicio</Link>
          <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5ECE2] text-[#52765D]"><LockKeyhole size={25}/></div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-[#8AA08B]">Acceso seguro</p>
          <h2 className="font-serif text-4xl text-[#20372B]">Panel administrativo</h2>
          <p className="mt-3 text-sm leading-6 text-[#858B83]">Ingresa con tus credenciales institucionales.</p>

          <form onSubmit={submit} className="mt-9 space-y-5">
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold text-[#435548]">Correo electrónico</label>
              <input id="admin-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@sema.com" className="w-full rounded-2xl border border-[#E0E2D8] bg-white px-4 py-4 text-sm outline-none transition focus:border-[#789B82] focus:ring-4 focus:ring-[#789B82]/10"/>
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm font-semibold text-[#435548]">Contraseña</label>
              <div className="flex items-center rounded-2xl border border-[#E0E2D8] bg-white pr-3 focus-within:border-[#789B82] focus-within:ring-4 focus-within:ring-[#789B82]/10">
                <input id="admin-password" type={visible ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Tu contraseña" className="w-full rounded-2xl bg-transparent px-4 py-4 text-sm outline-none"/>
                <button type="button" onClick={() => setVisible(!visible)} className="p-2 text-[#89958A]" aria-label="Mostrar u ocultar contraseña">{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full rounded-2xl bg-[#315D45] px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-[#315D45]/15 transition hover:-translate-y-0.5 hover:bg-[#254A36] disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Verificando acceso..." : "Ingresar al panel"}</button>
            {message && <p role="status" className="rounded-xl bg-[#E8EEE5] p-4 text-sm leading-6 text-[#49634D]">{message}</p>}
          </form>
          <p className="mt-8 text-center text-xs text-[#A0A49B]">Este acceso es independiente del inicio de sesión de aprendices y psicólogos.</p>
        </div>
      </section>
    </main>
  );
}

