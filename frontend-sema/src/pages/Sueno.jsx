import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Moon, Sun, Clock, BedDouble,
  Sparkles, CheckCircle2, History, CloudMoon
} from "lucide-react";
import bienestarService from "../services/bienestar";

const calidades = [
  { valor: "mala", nombre: "Mala", emoji: "😞" },
  { valor: "regular", nombre: "Regular", emoji: "😐" },
  { valor: "buena", nombre: "Buena", emoji: "🙂" },
  { valor: "excelente", nombre: "Excelente", emoji: "😴" }
];

const motivos = [
  "Estrés o preocupaciones",
  "Uso del celular antes de dormir",
  "Ruido o interrupciones",
  "Dolor o malestar físico",
  "Mucho trabajo o estudio",
  "Me desperté durante la noche",
  "Ninguno"
];

function formatearFecha(fecha) {
  if (!fecha) return "Fecha no disponible";

  const valor = new Date(fecha);

  if (Number.isNaN(valor.getTime())) return "Fecha no disponible";

  return valor.toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

export default function Sueno() {
  const [horas, setHoras] = useState("8");
  const [calidad, setCalidad] = useState("buena");
  const [motivo, setMotivo] = useState("Ninguno");
  const [historial, setHistorial] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  async function cargarHistorial() {
    try {
      const respuesta = await bienestarService.obtenerSueno();
      const registros = Array.isArray(respuesta.data)
        ? respuesta.data
        : respuesta.data?.registros || [];

      setHistorial(registros);
    } catch {
      setError("No pudimos cargar tu historial de sueño.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarHistorial();
  }, []);

  async function guardarRegistro(evento) {
    evento.preventDefault();

    if (!horas || Number(horas) < 1 || Number(horas) > 12) {
      setError("Selecciona una cantidad válida de horas.");
      return;
    }

    setGuardando(true);
    setError("");
    setMensaje("");

    try {
      await bienestarService.registrarSueno({
        horas: Number(horas),
        calidad,
        motivo
      });

      setMensaje("¡Tu descanso quedó registrado correctamente!");
      await cargarHistorial();
    } catch (err) {
      const mensajeServidor =
        err.response?.data?.mensaje ||
        err.response?.data?.error;

      setError(
        mensajeServidor ||
        "No pudimos guardar el registro. Es posible que ya hayas registrado tu sueño hoy."
      );
    } finally {
      setGuardando(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F7F2] px-4 py-6 text-[#19352D] sm:px-8">
      <div className="mx-auto max-w-6xl">

        <header className="mb-9 flex items-center justify-between">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#557361] transition hover:bg-[#E9EEE8]"
          >
            <ArrowLeft size={19} />
            Volver al inicio
          </Link>

          <img
            src="/assets/logo.png"
            alt="SEMA"
            className="h-11 w-11 object-contain"
          />
        </header>

        <section className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#79927F]">
            <Moon size={17} />
            TU DESCANSO TAMBIÉN IMPORTA
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            ¿Cómo descansaste?
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#78877E] sm:text-base">
            Lleva un registro de tu descanso y descubre cómo duermes.
            Cada pequeño dato te ayuda a conocerte mejor.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">

          <section className="rounded-[30px] border border-[#E8E9DF] bg-white p-5 shadow-sm sm:p-8">

            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#8A9B8D]">
                  REGISTRO DIARIO
                </p>
                <h2 className="mt-1 text-xl font-bold">
                  Tu última noche
                </h2>
              </div>

              <div className="rounded-2xl bg-[#EDF3EC] p-3 text-[#63866B]">
                <BedDouble size={23} />
              </div>
            </div>

            <form onSubmit={guardarRegistro}>

              <div className="mb-8">
                <label className="mb-3 block text-sm font-bold text-[#48674D]">
                  ¿Cuántas horas dormiste?
                </label>

                <div className="flex items-center gap-4 rounded-2xl bg-[#F3F6F1] p-4">
                  <Moon size={25} className="text-[#78977D]" />

                  <select
                    value={horas}
                    onChange={(e) => setHoras(e.target.value)}
                    className="w-full bg-transparent text-2xl font-bold text-[#42694D] outline-none"
                  >
                    {Array.from({ length: 23 }, (_, i) => (i + 1) * 0.5)
                      .filter(valor => valor <= 12)
                      .map(valor => (
                        <option key={valor} value={valor}>
                          {valor} {valor === 1 ? "hora" : "horas"}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label className="mb-3 block text-sm font-bold text-[#48674D]">
                  ¿Cómo fue la calidad de tu sueño?
                </label>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {calidades.map(item => (
                    <button
                      key={item.valor}
                      type="button"
                      onClick={() => setCalidad(item.valor)}
                      className={`rounded-2xl border p-4 text-center transition ${
                        calidad === item.valor
                          ? "border-[#92AE91] bg-[#F0F5EF] shadow-sm"
                          : "border-[#ECEEE8] hover:bg-[#F8F9F6]"
                      }`}
                    >
                      <span className="text-2xl">{item.emoji}</span>
                      <p className="mt-2 text-xs font-bold text-[#55715B]">
                        {item.nombre}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <label className="mb-3 block text-sm font-bold text-[#48674D]">
                  ¿Algo afectó tu descanso?
                </label>

                <select
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  className="w-full rounded-2xl border border-[#E5EAE2] bg-[#F8FAF7] px-4 py-4 text-sm text-[#55715B] outline-none focus:border-[#92AE91]"
                >
                  {motivos.map(item => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              )}

              {mensaje && (
                <div className="mb-5 flex items-center gap-2 rounded-xl bg-[#EDF4EC] p-4 text-sm text-[#52765D]">
                  <CheckCircle2 size={18} />
                  {mensaje}
                </div>
              )}

              <button
                type="submit"
                disabled={guardando}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#52785C] px-6 py-4 font-semibold text-white shadow-md transition hover:bg-[#3E6549] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <CheckCircle2 size={19} />
                {guardando ? "Guardando registro..." : "Guardar mi descanso"}
              </button>

            </form>
          </section>

          <aside className="space-y-6">

            <section className="rounded-[28px] bg-[#E9EFE6] p-6">
              <CloudMoon size={26} className="mb-4 text-[#779477]" />

              <h2 className="text-lg font-bold text-[#49684E]">
                Un descanso reparador
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#718474]">
                Dormir bien ayuda a tu concentración, memoria y bienestar
                emocional. No se trata de alcanzar la perfección, sino
                de conocer tus propios hábitos.
              </p>

              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/70 p-4">
                <Sun size={22} className="text-[#9A9A6D]" />
                <p className="text-xs leading-5 text-[#718474]">
                  Intenta mantener horarios de descanso regulares.
                </p>
              </div>
            </section>

            <section className="rounded-[28px] border border-[#E8E9DF] bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <History size={21} className="text-[#78977D]" />
                <h2 className="font-bold">Historial de descanso</h2>
              </div>

              {cargando ? (
                <p className="text-sm text-[#89958B]">
                  Cargando tus registros...
                </p>
              ) : historial.length === 0 ? (
                <div className="py-7 text-center">
                  <Moon size={30} className="mx-auto mb-3 text-[#A2B3A1]" />
                  <p className="text-sm font-semibold text-[#718474]">
                    Aún no tienes registros
                  </p>
                  <p className="mt-2 text-xs text-[#9AA49A]">
                    Cuando guardes tu primer descanso aparecerá aquí.
                  </p>
                </div>
              ) : (
                <div className="max-h-[390px] space-y-3 overflow-y-auto pr-1">
                  {historial.map((registro, indice) => {
                    const calidadRegistro = calidades.find(
                      item => item.valor === String(registro.calidad).toLowerCase()
                    );

                    return (
                      <div
                        key={registro._id || registro.id || indice}
                        className="rounded-2xl bg-[#F5F7F3] p-4"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-lg font-bold text-[#42694D]">
                            {registro.horas} horas
                          </span>
                          <span className="text-xl">
                            {calidadRegistro?.emoji || "🌙"}
                          </span>
                        </div>

                        <p className="mt-1 text-xs font-semibold capitalize text-[#718474]">
                          {registro.calidad || "Sin calidad registrada"}
                        </p>

                        <p className="mt-2 text-[11px] text-[#9AA49A]">
                          {formatearFecha(registro.fecha)}
                        </p>

                        {registro.motivo && (
                          <p className="mt-2 text-xs text-[#829084]">
                            {registro.motivo}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

          </aside>
        </div>

        <footer className="py-10 text-center">
          <p className="text-sm font-semibold text-[#58715D]">
            SEMA · Comunicación que sana
          </p>
          <p className="mt-1 text-xs text-[#A0AAA0]">
            Tu bienestar también merece tiempo.
          </p>
        </footer>

      </div>
    </main>
  );
}
