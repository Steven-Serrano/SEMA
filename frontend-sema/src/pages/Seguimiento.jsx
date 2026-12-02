import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, CalendarDays, Heart, Moon, NotebookPen,
  Sparkles, TrendingUp, Leaf, Smile, Meh, Frown,
  LoaderCircle, Clock3, BedDouble, RefreshCw
} from "lucide-react";
import bienestarService from "../services/bienestar";

const emociones = [
  { label: "Muy bien", icon: Smile, color: "bg-emerald-100 text-emerald-700" },
  { label: "Bien", icon: Smile, color: "bg-green-100 text-green-700" },
  { label: "Neutro", icon: Meh, color: "bg-amber-100 text-amber-700" },
  { label: "Triste", icon: Frown, color: "bg-indigo-100 text-indigo-700" },
  { label: "Ansioso", icon: Heart, color: "bg-rose-100 text-rose-700" },
];

const fechaValida = (valor) => {
  if (!valor) return null;
  const fecha = new Date(valor);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
};

const fechaTexto = (valor) => {
  const fecha = fechaValida(valor);
  if (!fecha) return "Fecha no disponible";

  return fecha.toLocaleDateString("es-CO", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const claveDia = (valor) => {
  const fecha = fechaValida(valor);
  if (!fecha) return null;

  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
};

export default function Seguimiento() {
  const [resumen, setResumen] = useState(null);
  const [semanales, setSemanales] = useState(null);
  const [emocionesRegistradas, setEmocionesRegistradas] = useState([]);
  const [diario, setDiario] = useState([]);
  const [suenos, setSuenos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const fecha = new Date();
  const mes = fecha.toLocaleDateString("es-CO", {
    month: "long",
    year: "numeric",
  });

  const primerDia = (new Date(
    fecha.getFullYear(),
    fecha.getMonth(),
    1
  ).getDay() + 6) % 7;

  const dias = new Date(
    fecha.getFullYear(),
    fecha.getMonth() + 1,
    0
  ).getDate();

  useEffect(() => {
    let activo = true;

    const cargarDatos = async () => {
      setCargando(true);
      setError("");

      const resultados = await Promise.allSettled([
        bienestarService.obtenerResumenMensual(),
        bienestarService.obtenerEstadisticasSemanales(),
        bienestarService.obtenerEstadosEmocionales(),
        bienestarService.obtenerDiario(),
        bienestarService.obtenerSueno(),
      ]);

      if (!activo) return;

      const [mensual, semanal, estados, entradas, descanso] = resultados;

      const fallidos = resultados.filter(
        (resultado) => resultado.status === "rejected"
      );

      if (mensual.status === "fulfilled") {
        setResumen(mensual.value.data);
      }

      if (semanal.status === "fulfilled") {
        setSemanales(semanal.value.data);
      }

      if (estados.status === "fulfilled") {
        setEmocionesRegistradas(
          Array.isArray(estados.value.data) ? estados.value.data : []
        );
      }

      if (entradas.status === "fulfilled") {
        setDiario(
          Array.isArray(entradas.value.data) ? entradas.value.data : []
        );
      }

      if (descanso.status === "fulfilled") {
        setSuenos(
          Array.isArray(descanso.value.data) ? descanso.value.data : []
        );
      }

      if (fallidos.length === resultados.length) {
        setError("No fue posible cargar tus datos. Comprueba tu conexión e inténtalo nuevamente.");
      } else if (fallidos.length > 0) {
        setError("Algunos datos no pudieron cargarse. El resto de tu seguimiento sigue disponible.");
      }

      setCargando(false);
    };

    cargarDatos();

    return () => {
      activo = false;
    };
  }, []);

  const conteoEmociones = useMemo(() => {
    return emociones.map((emocion) => ({
      ...emocion,
      cantidad: emocionesRegistradas.filter(
        (registro) =>
          String(registro.estado || "").trim().toLowerCase() ===
          emocion.label.toLowerCase()
      ).length,
    }));
  }, [emocionesRegistradas]);

  const totalEmociones = emocionesRegistradas.length;

  const ultimosRegistros = useMemo(() => {
    return [...emocionesRegistradas]
      .sort((a, b) => {
        return (
          (fechaValida(b.fecha)?.getTime() || 0) -
          (fechaValida(a.fecha)?.getTime() || 0)
        );
      })
      .slice(0, 5);
  }, [emocionesRegistradas]);

  const diasSueno = useMemo(() => {
    return new Set(
      suenos
        .map((registro) => claveDia(registro.fecha))
        .filter(Boolean)
    );
  }, [suenos]);

  const resumenTarjetas = [
    {
      title: "Meditaciones",
      icon: Sparkles,
      color: "bg-[#D8D0EF]",
      valor: resumen?.meditacion ?? "—",
      hint: "Sesiones este mes",
      semanal: semanales?.meditacion,
    },
    {
      title: "Diario emocional",
      icon: NotebookPen,
      color: "bg-[#DCE9DC]",
      valor: resumen?.diario ?? "—",
      hint: "Entradas este mes",
      semanal: semanales?.diario,
    },
    {
      title: "Descanso",
      icon: Moon,
      color: "bg-[#E8E2D7]",
      valor: resumen?.Sueno ?? "—",
      hint: "Noches este mes",
      semanal: semanales?.Sueno,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F4F0E8] px-5 py-8 text-[#25272B] md:px-10">
      <div className="mx-auto max-w-7xl">

        <Link
          to="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#66766B] transition hover:text-[#142D27]"
        >
          <ArrowLeft size={17} />
          Volver al inicio
        </Link>

        <header className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#D8D0EF] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#51466F]">
              <Sparkles size={14} />
              Tu proceso importa
            </span>

            <h1 className="font-serif text-4xl text-[#142D27] md:text-5xl">
              Mi seguimiento
            </h1>

            <p className="mt-3 max-w-xl text-[#858B83]">
              Un espacio para reconocer tus avances, entender tus emociones y cuidar de ti.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E0D6] bg-white/70 px-5 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#858B83]">
              Estamos en
            </p>
            <p className="mt-1 font-semibold capitalize text-[#142D27]">
              {mes}
            </p>
          </div>
        </header>

        <section className="mb-7 overflow-hidden rounded-[2rem] bg-[#142D27] p-7 text-white md:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="text-sm font-medium text-[#B8CEBC]">
                Un recordatorio para ti
              </span>

              <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
                Cada pequeño paso también es progreso.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
                Tu bienestar no es una carrera. Date permiso de avanzar a tu propio ritmo.
              </p>
            </div>

            <div className="flex h-24 w-24 shrink-0 items-center justify-center self-start rounded-full bg-[#789B82]/20 md:self-center">
              <Leaf size={43} className="text-[#B8CEBC]" strokeWidth={1.4} />
            </div>
          </div>
        </section>

        {error && (
          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800 sm:flex-row sm:items-center sm:justify-between">
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex shrink-0 items-center gap-2 font-semibold hover:underline"
            >
              <RefreshCw size={15} />
              Recargar
            </button>
          </div>
        )}

        <section className="mb-8">
          <div className="mb-4">
            <h2 className="font-serif text-2xl text-[#142D27]">
              Tu mes en perspectiva
            </h2>
            <p className="mt-1 text-sm text-[#858B83]">
              Tus actividades registradas durante este mes.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {resumenTarjetas.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-[#E5E0D6] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#142D27]/5"
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${item.color}`}>
                  <item.icon size={23} className="text-[#344D40]" />
                </div>

                <p className="text-sm font-semibold text-[#858B83]">
                  {item.title}
                </p>

                <p className="mt-2 text-3xl font-semibold text-[#142D27]">
                  {cargando ? (
                    <LoaderCircle className="animate-spin" size={25} />
                  ) : (
                    item.valor
                  )}
                </p>

                <p className="mt-1 text-xs text-[#858B83]">
                  {item.hint}
                </p>

                {item.semanal !== undefined && (
                  <div className="mt-4 border-t border-[#F0EEE8] pt-3">
                    <p className="text-xs text-[#66766B]">
                      <span className="font-bold">{item.semanal}</span>{" "}
                      días registrados en los últimos 7 días
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">

          <section className="rounded-3xl border border-[#E5E0D6] bg-white p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D8D0EF]">
                <Heart size={21} className="text-[#51466F]" />
              </div>

              <div>
                <h2 className="font-serif text-xl text-[#142D27]">
                  Balance emocional
                </h2>
                <p className="text-xs text-[#858B83]">
                  Tus emociones merecen ser escuchadas
                </p>
              </div>
            </div>

            {cargando ? (
              <div className="flex min-h-48 items-center justify-center">
                <LoaderCircle className="animate-spin text-[#789B82]" size={30} />
              </div>
            ) : totalEmociones === 0 ? (
              <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl bg-[#F8F7F3] px-5 text-center">
                <Heart size={30} className="mb-3 text-[#789B82]" />
                <p className="font-semibold text-[#34433A]">
                  Todavía no hay emociones registradas
                </p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-[#858B83]">
                  Cuando registres cómo te sientes, podrás reconocer tus emociones aquí.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-5 rounded-2xl bg-[#F8F7F3] p-4">
                  <p className="text-2xl font-semibold text-[#142D27]">
                    {totalEmociones}
                  </p>
                  <p className="text-xs text-[#858B83]">
                    Registros emocionales en tu historial
                  </p>
                </div>

                <div className="space-y-3">
                  {conteoEmociones.map((e) => {
                    const porcentaje = totalEmociones
                      ? (e.cantidad / totalEmociones) * 100
                      : 0;

                    return (
                      <div
                        key={e.label}
                        className="rounded-2xl bg-[#F8F7F3] px-4 py-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${e.color}`}>
                              <e.icon size={18} />
                            </span>
                            <span className="text-sm font-medium text-[#34433A]">
                              {e.label}
                            </span>
                          </div>

                          <span className="text-sm font-semibold text-[#34433A]">
                            {e.cantidad}
                          </span>
                        </div>

                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E9E7E0]">
                          <div
                            className="h-full rounded-full bg-[#789B82] transition-all"
                            style={{ width: `${porcentaje}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </section>

          <section className="rounded-3xl border border-[#E5E0D6] bg-white p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DCE9DC]">
                <TrendingUp size={21} className="text-[#42634B]" />
              </div>

              <div>
                <h2 className="font-serif text-xl text-[#142D27]">
                  Últimos registros
                </h2>
                <p className="text-xs text-[#858B83]">
                  Un vistazo a cómo te has sentido
                </p>
              </div>
            </div>

            {cargando ? (
              <div className="flex min-h-52 items-center justify-center">
                <LoaderCircle className="animate-spin text-[#789B82]" size={30} />
              </div>
            ) : ultimosRegistros.length === 0 ? (
              <div className="flex min-h-52 flex-col items-center justify-center rounded-2xl bg-[#F8F7F3] px-5 text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#DCE9DC]">
                  <Heart size={25} className="text-[#42634B]" />
                </div>

                <p className="font-semibold text-[#34433A]">
                  Tu historia comienza aquí
                </p>

                <p className="mt-2 max-w-xs text-sm leading-6 text-[#858B83]">
                  Cuando registres tus emociones, podrás consultar aquí tu historial.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {ultimosRegistros.map((registro) => {
                  const emocion = emociones.find(
                    (e) =>
                      e.label.toLowerCase() ===
                      String(registro.estado || "").trim().toLowerCase()
                  );

                  const Icono = emocion?.icon || Heart;
                  const color = emocion?.color || "bg-[#DCE9DC] text-[#42634B]";

                  return (
                    <article
                      key={registro._id || `${registro.estado}-${registro.fecha}`}
                      className="flex gap-3 rounded-2xl bg-[#F8F7F3] p-4"
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${color}`}>
                        <Icono size={19} />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-semibold capitalize text-[#34433A]">
                            {registro.estado}
                          </p>
                          <span className="text-xs text-[#858B83]">
                            {fechaTexto(registro.fecha)}
                          </span>
                        </div>

                        {registro.descripcion && (
                          <p className="mt-1 break-words text-sm leading-5 text-[#858B83]">
                            {registro.descripcion}
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        <section className="mt-6 rounded-3xl border border-[#E5E0D6] bg-white p-6 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8E2D7]">
              <CalendarDays size={21} className="text-[#6B665B]" />
            </div>

            <div>
              <h2 className="font-serif text-xl capitalize text-[#142D27]">
                Calendario del descanso
              </h2>
              <p className="text-xs capitalize text-[#858B83]">
                {mes}
              </p>
            </div>
          </div>

          {cargando ? (
            <div className="flex min-h-48 items-center justify-center">
              <LoaderCircle className="animate-spin text-[#789B82]" size={30} />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-7 gap-2 text-center">
                {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
                  <div key={d} className="py-2 text-xs font-bold text-[#858B83]">
                    {d}
                  </div>
                ))}

                {Array.from({ length: primerDia }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}

                {Array.from({ length: dias }, (_, i) => i + 1).map((d) => {
                  const fechaDia = new Date(
                    fecha.getFullYear(),
                    fecha.getMonth(),
                    d
                  );

                  const tieneSueno = diasSueno.has(claveDia(fechaDia));
                  const esHoy = d === fecha.getDate();

                  return (
                    <div
                      key={d}
                      title={
                        tieneSueno
                          ? "Registraste tu descanso este día"
                          : "Sin registro de sueño"
                      }
                      className={`relative flex aspect-square items-center justify-center rounded-xl text-sm transition ${
                        tieneSueno
                          ? "bg-[#DCE9DC] font-bold text-[#31563A]"
                          : esHoy
                            ? "bg-[#142D27] font-bold text-white"
                            : "bg-[#F8F7F3] text-[#66766B]"
                      }`}
                    >
                      {d}

                      {tieneSueno && (
                        <span className="absolute bottom-1 h-1 w-1 rounded-full bg-[#42634B]" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-xs text-[#858B83]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-[#DCE9DC]" />
                  Descanso registrado
                </span>

                <span className="inline-flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-[#142D27]" />
                  Hoy
                </span>
              </div>
            </>
          )}
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link
            to="/diario"
            className="flex items-center gap-4 rounded-3xl border border-[#E5E0D6] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCE9DC]">
              <NotebookPen size={23} className="text-[#42634B]" />
            </div>
            <div>
              <p className="font-semibold text-[#142D27]">
                Ir a mi diario
              </p>
              <p className="mt-1 text-xs text-[#858B83]">
                Escribe y registra tus pensamientos
              </p>
            </div>
          </Link>

          <Link
            to="/sueno"
            className="flex items-center gap-4 rounded-3xl border border-[#E5E0D6] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8E2D7]">
              <BedDouble size={23} className="text-[#6B665B]" />
            </div>
            <div>
              <p className="font-semibold text-[#142D27]">
                Registrar mi descanso
              </p>
              <p className="mt-1 text-xs text-[#858B83]">
                Cuida la calidad de tu sueño
              </p>
            </div>
          </Link>
        </section>

        <footer className="py-9 text-center">
          <img
            src="/assets/logo.png"
            alt="SEMA"
            className="mx-auto mb-2 h-9 w-9 object-contain"
          />
          <p className="text-sm font-semibold text-[#142D27]">
            SEMA · Comunicación que sana
          </p>
          <p className="mt-1 text-xs text-[#858B83]">
            Tu bienestar también merece un espacio.
          </p>
        </footer>
      </div>
    </main>
  );
}
