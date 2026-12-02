import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import bienestarService from "../services/bienestar";
import {
  ArrowLeft, BookHeart, Smile, Heart, Meh, Frown,
  CloudRain, Sparkles, LockKeyhole, PenLine, CalendarDays,
  Save, Leaf
} from "lucide-react";

const emociones = [
  { nombre: "Muy bien", icon: Sparkles, color: "#789B82" },
  { nombre: "Bien", icon: Smile, color: "#A9BDA9" },
  { nombre: "Neutral", icon: Meh, color: "#D8C99D" },
  { nombre: "Triste", icon: Frown, color: "#A7B5D4" },
  { nombre: "Ansioso", icon: CloudRain, color: "#C4A9D8" },
];

export default function Diario() {
  const [emocion, setEmocion] = useState("");
  const [intensidad, setIntensidad] = useState(5);
  const [titulo, setTitulo] = useState("");
  const [reflexion, setReflexion] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [entradaAbierta, setEntradaAbierta] = useState(null);
  const [editandoId, setEditandoId] = useState(null);

  const [entradas, setEntradas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sema_diario") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let activo = true;

    bienestarService.obtenerDiario()
      .then(({ data }) => {
        if (!activo || !Array.isArray(data)) return;

        const registros = data.map(registro => {
          let datos = {};
          try {
            datos = JSON.parse(registro.contenido || "{}");
          } catch {
            datos = { reflexion: registro.contenido || "" };
          }

          return {
            id: registro._id,
            emocion: datos.emocion || "Neutral",
            intensidad: datos.intensidad || 5,
            titulo: datos.titulo || "Entrada emocional",
            reflexion: datos.reflexion || "",
            fecha: registro.fecha
          };
        });

        setEntradas(registros);
      })
      .catch(() => {
        if (activo) {
          setMensaje("No se pudieron cargar las entradas del servidor. Se muestran los registros de este dispositivo.");
        }
      });

    return () => { activo = false; };
  }, []);
  async function guardarEntrada(e) {
    e.preventDefault();

    if (!emocion || !titulo.trim() || !reflexion.trim()) {
      setMensaje("Completa todos los campos antes de guardar.");
      return;
    }

    const actualizadas = editandoId
      ? entradas.map(entrada =>
          entrada.id === editandoId
            ? {
                ...entrada,
                emocion,
                intensidad,
                titulo: titulo.trim(),
                reflexion: reflexion.trim(),
                actualizado: new Date().toISOString()
              }
            : entrada
        )
      : [
          {
            id: Date.now(),
            emocion,
            intensidad,
            titulo: titulo.trim(),
            reflexion: reflexion.trim(),
            fecha: new Date().toISOString()
          },
          ...entradas
        ];

    try {
      const fueEdicion = Boolean(editandoId);
      const contenido = JSON.stringify({
        emocion,
        intensidad,
        titulo: titulo.trim(),
        reflexion: reflexion.trim()
      });

      if (fueEdicion) {
        await bienestarService.editarDiario(editandoId, contenido);
      } else {
        await bienestarService.guardarDiario(contenido);
      }

      const respuesta = await bienestarService.obtenerDiario();

      const registros = respuesta.data.map(registro => {
        let datos = {};
        try {
          datos = JSON.parse(registro.contenido || "{}");
        } catch {
          datos = { reflexion: registro.contenido || "" };
        }

        return {
          id: registro._id,
          emocion: datos.emocion || "Neutral",
          intensidad: datos.intensidad || 5,
          titulo: datos.titulo || "Entrada emocional",
          reflexion: datos.reflexion || "",
          fecha: registro.fecha
        };
      });

      setEntradas(registros);
      localStorage.setItem("sema_diario", JSON.stringify(registros));
      setEmocion("");
      setIntensidad(5);
      setTitulo("");
      setReflexion("");
      setEntradaAbierta(null);
      setEditandoId(null);
      setMensaje(fueEdicion
        ? "Tu entrada se actualizó correctamente."
        : "Tu entrada se guardó correctamente."
      );
    } catch (error) {
      setMensaje(error.response?.data?.error || "No fue posible guardar la entrada en el servidor.");
    }
  }

  function editarEntrada(entrada) {
    setEmocion(entrada.emocion);
    setIntensidad(entrada.intensidad);
    setTitulo(entrada.titulo);
    setReflexion(entrada.reflexion);
    setEntradaAbierta(entrada.id);
    setEditandoId(entrada.id);
    setMensaje("Estás editando una entrada anterior.");

    document.getElementById("titulo-diario")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  function cancelarEdicion() {
    setEditandoId(null);
    setEmocion("");
    setIntensidad(5);
    setTitulo("");
    setReflexion("");
    setMensaje("");
  }

  async function eliminarEntrada(id) {
    const actualizadas = entradas.filter(entrada => entrada.id !== id);

    try {
      await bienestarService.eliminarDiario(id);

      const actualizadas = entradas.filter(entrada => entrada.id !== id);
      setEntradas(actualizadas);
      localStorage.setItem("sema_diario", JSON.stringify(actualizadas));

      if (editandoId === id) cancelarEdicion();
      setMensaje("Entrada eliminada correctamente.");
    } catch (error) {
      setMensaje(error.response?.data?.error || "No fue posible eliminar la entrada del servidor.");
    }
  }

  function formatearFecha(fecha) {
    return new Date(fecha).toLocaleString("es-CO", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }

  return (
    <main className="min-h-screen bg-[#F4F0E8] px-5 py-8 text-[#25272B] md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link to="/dashboard" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#66766B] hover:text-[#142D27]">
          <ArrowLeft size={17} /> Volver al inicio
        </Link>

        <header className="mb-8">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#D8D0EF] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#51466F]">
            <BookHeart size={14} /> Espacio de reflexión
          </span>
          <h1 className="font-serif text-4xl text-[#142D27] md:text-5xl">Mi diario emocional</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#858B83]">
            Un espacio para escucharte, reconocer tus emociones y darle palabras a lo que estás viviendo.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <section className="rounded-[2rem] border border-[#E5E0D6] bg-white p-6 md:p-9">
            <div className="mb-7 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCE9DC] text-[#42634B]">
                <PenLine size={23} />
              </span>
              <div>
                <h2 className="font-serif text-2xl text-[#142D27]">¿Cómo te sientes hoy?</h2>
                <p className="text-xs text-[#858B83]">Tómate un momento para ti.</p>
              </div>
            </div>

            <form onSubmit={guardarEntrada} className="space-y-7">
              <div>
                <label className="mb-3 block text-sm font-semibold text-[#34433A]">Selecciona tu emoción</label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {emociones.map(({ nombre, icon: Icon, color }) => (
                    <button
                      key={nombre}
                      type="button"
                      onClick={() => setEmocion(nombre)}
                      className={`flex flex-col items-center gap-2 rounded-2xl border p-4 transition ${
                        emocion === nombre
                          ? "border-[#789B82] bg-[#EDF3EB] ring-2 ring-[#789B82]/20"
                          : "border-[#EEECE5] bg-[#FAF9F6] hover:border-[#A9BDA9]"
                      }`}
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: `${color}35`, color }}>
                        <Icon size={23} />
                      </span>
                      <span className="text-xs font-semibold text-[#34433A]">{nombre}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-semibold text-[#34433A]">Intensidad emocional</label>
                  <span className="rounded-xl bg-[#DCE9DC] px-3 py-1 text-sm font-bold text-[#42634B]">{intensidad}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={intensidad}
                  onChange={(e) => setIntensidad(Number(e.target.value))}
                  className="w-full cursor-pointer accent-[#789B82]"
                />
                <div className="mt-2 flex justify-between text-xs text-[#858B83]">
                  <span>Muy leve</span>
                  <span>Muy intensa</span>
                </div>
              </div>

              <div>
                <label htmlFor="titulo-diario" className="mb-2 block text-sm font-semibold text-[#34433A]">Dale un título a tu día</label>
                <input
                  id="titulo-diario"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ej. Hoy fue un día diferente..."
                  className="w-full rounded-2xl border border-[#E5E0D6] bg-[#FAF9F6] px-4 py-3 text-sm outline-none transition focus:border-[#789B82] focus:ring-2 focus:ring-[#789B82]/15"
                />
              </div>

              <div>
                <label htmlFor="reflexion-diario" className="mb-2 block text-sm font-semibold text-[#34433A]">Cuéntanos lo que estás sintiendo</label>
                <textarea
                  id="reflexion-diario"
                  value={reflexion}
                  onChange={(e) => setReflexion(e.target.value)}
                  rows={7}
                  placeholder="Puedes escribir libremente. ¿Qué pasó hoy? ¿Qué te hizo sentir así? ¿Qué necesitas en este momento?"
                  className="w-full resize-y rounded-2xl border border-[#E5E0D6] bg-[#FAF9F6] px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#789B82] focus:ring-2 focus:ring-[#789B82]/15"
                />
              </div>

              <button
                type="submit"
                disabled={!emocion || !titulo.trim() || !reflexion.trim()}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#142D27] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#294B3D] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Save size={18} /> {editandoId ? "Guardar cambios" : "Guardar entrada"}
              </button>

              {editandoId && (
                <button
                  type="button"
                  onClick={cancelarEdicion}
                  className="w-full rounded-2xl border border-[#E5E0D6] px-6 py-3 text-sm font-semibold text-[#66766B] transition hover:bg-[#F8F7F3]"
                >
                  Cancelar edición
                </button>
              )}

              {mensaje && (
                <p role="status" className="rounded-xl bg-[#E8EEE5] p-4 text-center text-xs leading-5 text-[#49634D]">
                  {mensaje}
                </p>
              )}
            </form>
          </section>

          <aside className="space-y-5">
            <section className="overflow-hidden rounded-[2rem] bg-[#142D27] p-7 text-white">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#B8CEBC]">
                <Heart size={24} />
              </div>
              <h2 className="font-serif text-2xl">Un momento para ti</h2>
              <p className="mt-3 text-sm leading-7 text-white/65">
                No tienes que tener todas las respuestas. A veces, reconocer lo que sientes es un buen comienzo.
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#B8CEBC]">
                <Leaf size={16} /> Permítete sentir.
              </div>
            </section>

            <section className="rounded-[2rem] border border-[#E5E0D6] bg-white p-6">
              <div className="mb-4 flex items-center gap-3">
                <CalendarDays className="text-[#789B82]" size={21} />
                <h3 className="font-serif text-xl text-[#142D27]">Mis entradas</h3>
              </div>
              {entradas.length === 0 ? (
                <div className="rounded-2xl bg-[#F8F7F3] px-5 py-8 text-center">
                  <BookHeart className="mx-auto mb-3 text-[#A9BDA9]" size={30} />
                  <p className="text-sm font-semibold text-[#34433A]">Tu historia comienza aquí</p>
                  <p className="mt-2 text-xs leading-5 text-[#858B83]">Todavía no tienes entradas. Cuando escribas tu primera reflexión, aparecerá aquí.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-[#858B83]">{entradas.length} {entradas.length === 1 ? "entrada guardada" : "entradas guardadas"}</p>

                  {entradas.map(entrada => (
                    <article key={entrada.id} className="rounded-2xl border border-[#EAE7DF] bg-[#FAF9F6] p-4">
                      <button
                        type="button"
                        onClick={() => setEntradaAbierta(entradaAbierta === entrada.id ? null : entrada.id)}
                        className="w-full text-left"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full bg-[#E5ECE2] px-3 py-1 text-xs font-semibold text-[#42634B]">{entrada.emocion}</span>
                          <span className="text-xs text-[#858B83]">{entrada.intensidad}/10</span>
                        </div>
                        <h4 className="mt-3 text-sm font-bold text-[#34433A]">{entrada.titulo}</h4>
                        <p className="mt-1 text-xs text-[#858B83]">{formatearFecha(entrada.fecha)}</p>
                        <p className="mt-2 text-xs leading-5 text-[#72796F]">
                          {entradaAbierta === entrada.id
                            ? entrada.reflexion
                            : `${entrada.reflexion.slice(0, 85)}${entrada.reflexion.length > 85 ? "..." : ""}`}
                        </p>
                        <span className="mt-3 inline-block text-xs font-semibold text-[#52765D]">
                          {entradaAbierta === entrada.id ? "Cerrar reflexión ↑" : "Leer reflexión completa →"}
                        </span>
                      </button>

                      <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-[#EAE7DF] pt-3">
                        <button
                          type="button"
                          onClick={() => editarEntrada(entrada)}
                          className="text-xs font-semibold text-[#52765D] hover:text-[#315D45]"
                        >
                          Editar entrada
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            eliminarEntrada(entrada.id);
                            if (entradaAbierta === entrada.id) setEntradaAbierta(null);
                          }}
                          className="text-xs font-semibold text-[#A45D5D] hover:text-[#813D3D]"
                        >
                          Eliminar entrada
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <div className="flex items-start gap-3 rounded-2xl border border-[#E5E0D6] bg-[#EAE6F2] p-5">
              <LockKeyhole size={19} className="mt-0.5 shrink-0 text-[#655783]" />
              <p className="text-xs leading-5 text-[#625B72]">Tus reflexiones son personales. La privacidad y el acceso a tus entradas se gestionarán mediante tu cuenta.</p>
            </div>
          </aside>
        </div>

        <footer className="py-9 text-center">
          <img src="/assets/logo.png" alt="SEMA" className="mx-auto mb-2 h-9 w-9 object-contain" />
          <p className="text-sm font-semibold text-[#142D27]">SEMA · Comunicación que sana</p>
        </footer>
      </div>
    </main>
  );
}











