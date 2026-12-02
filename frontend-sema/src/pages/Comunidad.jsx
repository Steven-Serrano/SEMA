import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Users, Heart, MessageCircle, Send,
  PlusCircle, Sparkles, ShieldCheck, Leaf, Image,
  MoreHorizontal
} from "lucide-react";

export default function Comunidad() {
  const [publicacion, setPublicacion] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [publicaciones, setPublicaciones] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sema_comunidad") || "[]");
    } catch {
      return [];
    }
  });

  const [comentariosTexto, setComentariosTexto] = useState({});
  const [editandoId, setEditandoId] = useState(null);
  const [contenidoEdicion, setContenidoEdicion] = useState("");

  const [comentarioEditando, setComentarioEditando] = useState(null);
  const [textoComentarioEdicion, setTextoComentarioEdicion] = useState("");
  const [respondiendoA, setRespondiendoA] = useState(null);
  const [textosRespuesta, setTextosRespuesta] = useState({});
  const [menuAbierto, setMenuAbierto] = useState(null);
  const [respuestaEditando, setRespuestaEditando] = useState(null);
  const [textoRespuestaEdicion, setTextoRespuestaEdicion] = useState("");

  function crearPublicacion(e) {
    e.preventDefault();

    if (!publicacion.trim()) {
      setMensaje("Escribe algo antes de publicar.");
      return;
    }

    const nuevaPublicacion = {
      id: Date.now(),
      autor: "Tú",
      contenido: publicacion.trim(),
      fecha: new Date().toISOString(),
      reacciones: 0,
      comentarios: []
    };

    const actualizadas = [nuevaPublicacion, ...publicaciones];

    try {
      localStorage.setItem("sema_comunidad", JSON.stringify(actualizadas));
      setPublicaciones(actualizadas);
      setPublicacion("");
      setMensaje("Tu publicación se guardó correctamente.");
    } catch {
      setMensaje("No fue posible guardar la publicación.");
    }
  }

  function actualizarPublicaciones(actualizadas) {
    try {
      localStorage.setItem("sema_comunidad", JSON.stringify(actualizadas));
      setPublicaciones(actualizadas);
      return true;
    } catch {
      setMensaje("No fue posible guardar los cambios.");
      return false;
    }
  }

  function reaccionarPublicacion(id) {
    const actualizadas = publicaciones.map((entrada) => {
      if (entrada.id !== id) return entrada;

      const yaReacciono = Boolean(entrada.reaccionaste);

      return {
        ...entrada,
        reaccionaste: !yaReacciono,
        reacciones: Math.max(
          0,
          (entrada.reacciones || 0) + (yaReacciono ? -1 : 1)
        )
      };
    });

    actualizarPublicaciones(actualizadas);
  }

  function comentarPublicacion(id) {
    const texto = (comentariosTexto[id] || "").trim();

    if (!texto) return;

    const actualizadas = publicaciones.map((entrada) => {
      if (entrada.id !== id) return entrada;

      return {
        ...entrada,
        comentarios: [
          ...(entrada.comentarios || []),
          {
            id: Date.now(),
            autor: "Tú",
            contenido: texto,
            fecha: new Date().toISOString()
          }
        ]
      };
    });

    if (actualizarPublicaciones(actualizadas)) {
      setComentariosTexto((actuales) => ({
        ...actuales,
        [id]: ""
      }));
      setMensaje("Comentario agregado.");
    }
  }

  function iniciarEdicion(entrada) {
    setEditandoId(entrada.id);
    setContenidoEdicion(entrada.contenido);
  }

  function cancelarEdicion() {
    setEditandoId(null);
    setContenidoEdicion("");
  }

  function guardarEdicion(id) {
    if (!contenidoEdicion.trim()) {
      setMensaje("La publicación no puede quedar vacía.");
      return;
    }

    const actualizadas = publicaciones.map((entrada) =>
      entrada.id === id
        ? {
            ...entrada,
            contenido: contenidoEdicion.trim(),
            actualizadaEn: new Date().toISOString()
          }
        : entrada
    );

    if (actualizarPublicaciones(actualizadas)) {
      cancelarEdicion();
      setMensaje("Publicación actualizada correctamente.");
    }
  }

  function eliminarPublicacion(id) {
    const confirmar = window.confirm(
      "¿Seguro que deseas eliminar esta publicación? Esta acción no se puede deshacer."
    );

    if (!confirmar) return;

    const actualizadas = publicaciones.filter((entrada) => entrada.id !== id);

    if (actualizarPublicaciones(actualizadas)) {
      if (editandoId === id) cancelarEdicion();
      setMensaje("Publicación eliminada.");
    }
  }

  function reaccionarComentario(publicacionId, comentarioId) {
    const actualizadas = publicaciones.map((entrada) => {
      if (entrada.id !== publicacionId) return entrada;

      return {
        ...entrada,
        comentarios: (entrada.comentarios || []).map((comentario) => {
          if (comentario.id !== comentarioId) return comentario;

          const reaccionaste = Boolean(comentario.reaccionaste);

          return {
            ...comentario,
            reaccionaste: !reaccionaste,
            reacciones: Math.max(
              0,
              (comentario.reacciones || 0) + (reaccionaste ? -1 : 1)
            )
          };
        })
      };
    });

    actualizarPublicaciones(actualizadas);
  }

  function iniciarEdicionComentario(comentario) {
    setComentarioEditando(comentario.id);
    setTextoComentarioEdicion(comentario.contenido);
  }

  function cancelarEdicionComentario() {
    setComentarioEditando(null);
    setTextoComentarioEdicion("");
  }

  function guardarEdicionComentario(publicacionId, comentarioId) {
    if (!textoComentarioEdicion.trim()) {
      setMensaje("El comentario no puede quedar vacío.");
      return;
    }

    const actualizadas = publicaciones.map((entrada) => {
      if (entrada.id !== publicacionId) return entrada;

      return {
        ...entrada,
        comentarios: (entrada.comentarios || []).map((comentario) =>
          comentario.id === comentarioId
            ? {
                ...comentario,
                contenido: textoComentarioEdicion.trim(),
                actualizadaEn: new Date().toISOString()
              }
            : comentario
        )
      };
    });

    if (actualizarPublicaciones(actualizadas)) {
      cancelarEdicionComentario();
      setMensaje("Comentario actualizado.");
    }
  }

  function eliminarComentario(publicacionId, comentarioId) {
    if (!window.confirm("¿Deseas eliminar este comentario y sus respuestas?")) {
      return;
    }

    const actualizadas = publicaciones.map((entrada) => {
      if (entrada.id !== publicacionId) return entrada;

      return {
        ...entrada,
        comentarios: (entrada.comentarios || []).filter(
          (comentario) => comentario.id !== comentarioId
        )
      };
    });

    if (actualizarPublicaciones(actualizadas)) {
      if (comentarioEditando === comentarioId) {
        cancelarEdicionComentario();
      }

      setMensaje("Comentario eliminado.");
    }
  }

  function actualizarArbolRespuestas(respuestas, respuestaId, actualizar) {
    return (respuestas || []).map((respuesta) => {
      if (respuesta.id === respuestaId) {
        return actualizar(respuesta);
      }

      return {
        ...respuesta,
        respuestas: actualizarArbolRespuestas(
          respuesta.respuestas || [],
          respuestaId,
          actualizar
        )
      };
    });
  }

  function agregarRespuestaEnArbol(respuestas, padreId, nuevaRespuesta) {
    if (padreId === null) {
      return [...(respuestas || []), nuevaRespuesta];
    }

    return (respuestas || []).map((respuesta) => {
      if (respuesta.id === padreId) {
        return {
          ...respuesta,
          respuestas: [
            ...(respuesta.respuestas || []),
            nuevaRespuesta
          ]
        };
      }

      return {
        ...respuesta,
        respuestas: agregarRespuestaEnArbol(
          respuesta.respuestas || [],
          padreId,
          nuevaRespuesta
        )
      };
    });
  }

  function responderComentario(publicacionId, comentarioId, respuestaPadreId = null) {
    const clave = comentarioId + "-" + (respuestaPadreId ?? "raiz");
    const texto = (textosRespuesta[clave] || "").trim();

    if (!texto) return;

    const nuevaRespuesta = {
      id: Date.now(),
      autor: "Tú",
      contenido: texto,
      fecha: new Date().toISOString(),
      reacciones: 0,
      reaccionaste: false,
      respuestas: []
    };

    const actualizadas = publicaciones.map((entrada) => {
      if (entrada.id !== publicacionId) return entrada;

      return {
        ...entrada,
        comentarios: (entrada.comentarios || []).map((comentario) => {
          if (comentario.id !== comentarioId) return comentario;

          return {
            ...comentario,
            respuestas: agregarRespuestaEnArbol(
              comentario.respuestas || [],
              respuestaPadreId,
              nuevaRespuesta
            )
          };
        })
      };
    });

    if (actualizarPublicaciones(actualizadas)) {
      setTextosRespuesta((actuales) => ({
        ...actuales,
        [clave]: ""
      }));
      setRespondiendoA(null);
      setMensaje("Respuesta publicada.");
    }
  }

  function reaccionarRespuesta(publicacionId, comentarioId, respuestaId) {
    const actualizadas = publicaciones.map((entrada) => {
      if (entrada.id !== publicacionId) return entrada;

      return {
        ...entrada,
        comentarios: (entrada.comentarios || []).map((comentario) => {
          if (comentario.id !== comentarioId) return comentario;

          return {
            ...comentario,
            respuestas: actualizarArbolRespuestas(
              comentario.respuestas || [],
              respuestaId,
              (respuesta) => {
                const reaccionaste = Boolean(respuesta.reaccionaste);

                return {
                  ...respuesta,
                  reaccionaste: !reaccionaste,
                  reacciones: Math.max(
                    0,
                    (respuesta.reacciones || 0) + (reaccionaste ? -1 : 1)
                  )
                };
              }
            )
          };
        })
      };
    });

    actualizarPublicaciones(actualizadas);
  }

  function iniciarEdicionRespuesta(publicacionId, comentarioId, respuesta) {
    setRespuestaEditando({
      publicacionId,
      comentarioId,
      respuestaId: respuesta.id
    });
    setTextoRespuestaEdicion(respuesta.contenido);
    setMenuAbierto(null);
  }

  function cancelarEdicionRespuesta() {
    setRespuestaEditando(null);
    setTextoRespuestaEdicion("");
  }

  function guardarEdicionRespuesta(publicacionId, comentarioId, respuestaId) {
    const texto = textoRespuestaEdicion.trim();
    if (!texto) return;

    const actualizadas = publicaciones.map((entrada) => {
      if (entrada.id !== publicacionId) return entrada;

      return {
        ...entrada,
        comentarios: (entrada.comentarios || []).map((comentario) => {
          if (comentario.id !== comentarioId) return comentario;

          return {
            ...comentario,
            respuestas: actualizarArbolRespuestas(
              comentario.respuestas || [],
              respuestaId,
              (respuesta) => ({
                ...respuesta,
                contenido: texto,
                actualizadaEn: new Date().toISOString()
              })
            )
          };
        })
      };
    });

    if (actualizarPublicaciones(actualizadas)) {
      cancelarEdicionRespuesta();
      setMensaje("Respuesta actualizada.");
    }
  }

  function eliminarRespuesta(publicacionId, comentarioId, respuestaId) {
    const actualizadas = publicaciones.map((entrada) => {
      if (entrada.id !== publicacionId) return entrada;

      return {
        ...entrada,
        comentarios: (entrada.comentarios || []).map((comentario) => {
          if (comentario.id !== comentarioId) return comentario;

          function quitarDelArbol(respuestas) {
            return (respuestas || [])
              .filter((respuesta) => respuesta.id !== respuestaId)
              .map((respuesta) => ({
                ...respuesta,
                respuestas: quitarDelArbol(respuesta.respuestas || [])
              }));
          }

          return {
            ...comentario,
            respuestas: quitarDelArbol(comentario.respuestas || [])
          };
        })
      };
    });

    if (actualizarPublicaciones(actualizadas)) {
      if (respuestaEditando?.respuestaId === respuestaId) {
        cancelarEdicionRespuesta();
      }
      setMenuAbierto(null);
      setRespondiendoA(null);
      setMensaje("Respuesta eliminada.");
    }
  }

  function renderizarRespuestas(respuestas, publicacionId, comentarioId, nivel = 0) {
    return (respuestas || []).map((respuesta) => {
      const clave = comentarioId + "-" + respuesta.id;
      const estaRespondiendo = respondiendoA === clave;
      const estaEditando = respuestaEditando?.respuestaId === respuesta.id;
      const claveMenu = "respuesta-" + publicacionId + "-" + comentarioId + "-" + respuesta.id;

      return (
        <div
          key={respuesta.id}
          className="space-y-2"
          style={{ marginLeft: nivel === 0 ? 0 : 16 }}
        >
          <div className="rounded-lg bg-white/80 p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#42634B]">
                {respuesta.autor}
              </span>

              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[#858B83]">
                  {new Date(respuesta.fecha).toLocaleString("es-CO", {
                    dateStyle: "short",
                    timeStyle: "short"
                  })}
                </span>

                <div className="relative shrink-0">
                  <button
                    type="button"
                    aria-label="Opciones de la respuesta"
                    aria-expanded={menuAbierto === claveMenu}
                    onClick={() =>
                      setMenuAbierto(menuAbierto === claveMenu ? null : claveMenu)
                    }
                    className="rounded-full p-1 text-[#858B83] transition hover:bg-[#EDE9E1] hover:text-[#142D27]"
                  >
                    <MoreHorizontal size={17} />
                  </button>

                  {menuAbierto === claveMenu && (
                    <div className="absolute right-0 top-8 z-30 w-48 overflow-hidden rounded-xl border border-[#E5E0D6] bg-white py-1 shadow-xl">
                      <button
                        type="button"
                        onClick={() =>
                          iniciarEdicionRespuesta(publicacionId, comentarioId, respuesta)
                        }
                        className="w-full px-4 py-3 text-left text-sm font-medium text-[#25272B] transition hover:bg-[#F4F0E8]"
                      >
                        Editar respuesta
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          eliminarRespuesta(publicacionId, comentarioId, respuesta.id)
                        }
                        className="w-full px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        Eliminar respuesta
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {estaEditando ? (
              <div className="space-y-2">
                <textarea
                  value={textoRespuestaEdicion}
                  onChange={(e) => setTextoRespuestaEdicion(e.target.value)}
                  maxLength={500}
                  rows={3}
                  className="w-full resize-y rounded-xl border border-[#E5E0D6] bg-white px-3 py-2 text-sm outline-none focus:border-[#789B82]"
                />

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      guardarEdicionRespuesta(publicacionId, comentarioId, respuesta.id)
                    }
                    disabled={!textoRespuestaEdicion.trim()}
                    className="rounded-lg bg-[#42634B] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#34513C] disabled:opacity-50"
                  >
                    Guardar cambios
                  </button>

                  <button
                    type="button"
                    onClick={cancelarEdicionRespuesta}
                    className="rounded-lg px-3 py-2 text-xs font-semibold text-[#647067] transition hover:bg-[#EDE9E1]"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <p className="whitespace-pre-wrap break-words text-sm leading-6 text-[#25272B]">
                {respuesta.contenido}
                {respuesta.actualizadaEn && (
                  <span className="ml-1 text-[10px] text-[#858B83]">· Editado</span>
                )}
              </p>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  reaccionarRespuesta(publicacionId, comentarioId, respuesta.id)
                }
                className={`flex items-center gap-1.5 text-xs font-semibold transition ${
                  respuesta.reaccionaste
                    ? "text-rose-600"
                    : "text-[#858B83] hover:text-rose-600"
                }`}
              >
                <Heart
                  size={14}
                  fill={respuesta.reaccionaste ? "currentColor" : "none"}
                />
                {respuesta.reaccionaste ? "Te gusta" : "Me gusta"}
                · {respuesta.reacciones || 0}
              </button>

              <button
                type="button"
                onClick={() => setRespondiendoA(estaRespondiendo ? null : clave)}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#858B83] transition hover:text-[#42634B]"
              >
                <MessageCircle size={14} />
                Responder
              </button>
            </div>

            {estaRespondiendo && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  responderComentario(publicacionId, comentarioId, respuesta.id);
                }}
                className="mt-3 flex flex-col gap-2 sm:flex-row"
              >
                <input
                  type="text"
                  value={textosRespuesta[clave] || ""}
                  onChange={(e) =>
                    setTextosRespuesta((actuales) => ({
                      ...actuales,
                      [clave]: e.target.value
                    }))
                  }
                  placeholder={`Responder a ${respuesta.autor}...`}
                  maxLength={500}
                  className="min-w-0 flex-1 rounded-xl border border-[#E5E0D6] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#789B82]"
                />

                <button
                  type="submit"
                  disabled={!(textosRespuesta[clave] || "").trim()}
                  className="rounded-xl bg-[#42634B] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#34513C] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Enviar
                </button>
              </form>
            )}
          </div>

          {(respuesta.respuestas || []).length > 0 && (
            <div className="space-y-2 border-l-2 border-[#DCE9DC] pl-3">
              {renderizarRespuestas(
                respuesta.respuestas,
                publicacionId,
                comentarioId,
                nivel + 1
              )}
            </div>
          )}
        </div>
      );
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
            <Users size={14} /> Un espacio para compartir
          </span>
          <h1 className="font-serif text-4xl text-[#142D27] md:text-5xl">Nuestra comunidad</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#858B83]">
            Un lugar para compartir experiencias, encontrar apoyo y recordar que no estamos solos.
          </p>
        </header>

        <section className="mb-6 overflow-hidden rounded-[2rem] bg-[#142D27] p-7 text-white md:p-9">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8CEBC]">Conexión y bienestar</span>
              <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight md:text-4xl">
                Cada historia merece ser escuchada.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
                Comparte desde el respeto, escucha con empatía y construyamos juntos un espacio seguro.
              </p>
            </div>
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 text-[#C7DCCB] md:h-32 md:w-32">
              <Heart size={55} strokeWidth={1.2} />
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="space-y-5">
            <section className="rounded-[2rem] border border-[#E5E0D6] bg-white p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DCE9DC] text-[#42634B]">
                  <PlusCircle size={22} />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-[#142D27]">Comparte algo con la comunidad</h2>
                  <p className="text-xs text-[#858B83]">Tu voz también importa.</p>
                </div>
              </div>

              <form onSubmit={crearPublicacion}>
                <textarea
                  value={publicacion}
                  onChange={(e) => setPublicacion(e.target.value)}
                  rows={4}
                  placeholder="¿Qué te gustaría compartir hoy?"
                  className="w-full resize-y rounded-2xl border border-[#E5E0D6] bg-[#FAF9F6] p-4 text-sm leading-6 outline-none transition focus:border-[#789B82] focus:ring-2 focus:ring-[#789B82]/15"
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-xs text-[#858B83]">
                    <ShieldCheck size={16} /> Comparte con respeto.
                  </span>
                  <button
                    type="submit"
                    disabled={!publicacion.trim()}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#142D27] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#294B3D] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Publicar <Send size={15} />
                  </button>
                </div>
              </form>
              {mensaje && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-xl bg-[#E8F5F0] px-4 py-3 text-center text-xs font-medium text-[#00695C]"
                >
                  {mensaje}
                </p>
              )}

              <p className="mt-3 text-center text-xs leading-5 text-[#858B83]">
                Esta versión guarda tus publicaciones en este navegador. La comunidad compartida estará disponible cuando conectemos el backend.
              </p>
            </section>

            <section className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl text-[#142D27]">
                  Publicaciones
                </h2>
                <span className="rounded-full bg-[#D8D0EF] px-3 py-1 text-xs font-semibold text-[#51466F]">
                  {publicaciones.length} compartidas
                </span>
              </div>

              {publicaciones.length === 0 ? (
                <div className="rounded-[2rem] border border-[#E5E0D6] bg-white p-7 text-center md:p-10">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#D8D0EF] text-[#655783]">
                    <MessageCircle size={30} />
                  </div>
                  <h3 className="font-serif text-2xl text-[#142D27]">
                    Aquí comienzan las conversaciones
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#858B83]">
                    Todavía no hay publicaciones. ¡Puedes ser la primera persona en compartir algo!
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F4F0E8] px-4 py-2 text-xs font-medium text-[#66766B]">
                    <Sparkles size={14} /> Espacio preparado para la comunidad
                  </div>
                </div>
              ) : (
                publicaciones.map((entrada) => (
                  <article
                    key={entrada.id}
                    className="rounded-[2rem] border border-[#E5E0D6] bg-white p-6"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DCE9DC] text-[#42634B]">
                        <Users size={20} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#142D27]">
                          {entrada.autor}
                        </h3>
                        <p className="text-xs text-[#858B83]">
                          {new Date(entrada.fecha).toLocaleString("es-CO", {
                            dateStyle: "medium",
                            timeStyle: "short"
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="relative mb-3 flex justify-end">
                      <button
                        type="button"
                        aria-label="Opciones de publicación"
                        aria-expanded={menuAbierto === `publicacion-${entrada.id}`}
                        onClick={() =>
                          setMenuAbierto(
                            menuAbierto === `publicacion-${entrada.id}`
                              ? null
                              : `publicacion-${entrada.id}`
                          )
                        }
                        className="rounded-full p-2 text-[#858B83] transition hover:bg-[#F4F0E8] hover:text-[#142D27]"
                      >
                        <MoreHorizontal size={21} />
                      </button>

                      {menuAbierto === `publicacion-${entrada.id}` && (
                        <div className="absolute right-0 top-11 z-20 w-48 overflow-hidden rounded-xl border border-[#E5E0D6] bg-white py-1 shadow-xl">
                          <button
                            type="button"
                            onClick={() => {
                              iniciarEdicion(entrada);
                              setMenuAbierto(null);
                            }}
                            className="flex w-full items-center px-4 py-3 text-left text-sm font-medium text-[#25272B] transition hover:bg-[#F4F0E8]"
                          >
                            Editar publicación
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setMenuAbierto(null);
                              eliminarPublicacion(entrada.id);
                            }}
                            className="flex w-full items-center px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                          >
                            Eliminar publicación
                          </button>
                        </div>
                      )}
                    </div>

                    {editandoId === entrada.id ? (
                      <div className="space-y-3">
                        <textarea
                          value={contenidoEdicion}
                          onChange={(e) => setContenidoEdicion(e.target.value)}
                          rows={4}
                          maxLength={3000}
                          className="w-full resize-y rounded-xl border border-[#E5E0D6] bg-[#FAF9F6] p-4 text-sm leading-6 outline-none focus:border-[#789B82]"
                        />

                        <div className="flex flex-wrap justify-end gap-2">
                          <button
                            type="button"
                            onClick={cancelarEdicion}
                            className="rounded-xl border border-[#E5E0D6] px-4 py-2 text-xs font-semibold text-[#66766B] hover:bg-[#FAF9F6]"
                          >
                            Cancelar
                          </button>
                          <button
                            type="button"
                            onClick={() => guardarEdicion(entrada.id)}
                            disabled={!contenidoEdicion.trim()}
                            className="rounded-xl bg-[#142D27] px-4 py-2 text-xs font-semibold text-white hover:bg-[#294B3D] disabled:opacity-40"
                          >
                            Guardar cambios
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#25272B]">
                        {entrada.contenido}
                      </p>
                    )}

                    <div className="mt-5 border-t border-[#E5E0D6] pt-4">
                      <div className="mb-4 flex flex-wrap items-center gap-5 text-xs">
                        <button
                          type="button"
                          onClick={() => reaccionarPublicacion(entrada.id)}
                          className={`inline-flex items-center gap-2 font-semibold transition ${
                            entrada.reaccionaste
                              ? "text-rose-600"
                              : "text-[#858B83] hover:text-rose-600"
                          }`}
                        >
                          <Heart
                            size={17}
                            fill={entrada.reaccionaste ? "currentColor" : "none"}
                          />
                          {entrada.reaccionaste ? "Te gusta" : "Me gusta"}
                          · {entrada.reacciones || 0}
                        </button>

                        <span className="flex items-center gap-2 text-[#858B83]">
                          <MessageCircle size={16} />
                          {(entrada.comentarios || []).length} comentarios
                        </span>
                      </div>

                      {(entrada.comentarios || []).length > 0 && (
                        <div className="mb-4 space-y-3">
                          {entrada.comentarios.map((comentario) => (
                            <div
                              key={comentario.id}
                              className="rounded-xl bg-[#FAF9F6] p-3"
                            >
                              <div className="mb-2 flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <span className="text-xs font-bold text-[#142D27]">
                                    {comentario.autor}
                                  </span>
                                  <p className="text-[10px] text-[#858B83]">
                                    {new Date(comentario.fecha).toLocaleString("es-CO", {
                                      dateStyle: "short",
                                      timeStyle: "short"
                                    })}
                                    {comentario.actualizadaEn ? " · Editado" : ""}
                                  </p>
                                </div>

                                <div className="relative shrink-0">
                                  <button
                                    type="button"
                                    aria-label="Opciones del comentario"
                                    aria-expanded={
                                      menuAbierto === "comentario-" + entrada.id + "-" + comentario.id
                                    }
                                    onClick={() => {
                                      const clave = "comentario-" + entrada.id + "-" + comentario.id;
                                      setMenuAbierto(menuAbierto === clave ? null : clave);
                                    }}
                                    className="rounded-full p-1.5 text-[#858B83] transition hover:bg-[#EDE9E1] hover:text-[#142D27]"
                                  >
                                    <MoreHorizontal size={19} />
                                  </button>

                                  {menuAbierto === "comentario-" + entrada.id + "-" + comentario.id && (
                                    <div className="absolute right-0 top-9 z-30 w-48 overflow-hidden rounded-xl border border-[#E5E0D6] bg-white py-1 shadow-xl">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          iniciarEdicionComentario(comentario);
                                          setMenuAbierto(null);
                                        }}
                                        className="w-full px-4 py-3 text-left text-sm font-medium text-[#25272B] transition hover:bg-[#F4F0E8]"
                                      >
                                        Editar comentario
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setMenuAbierto(null);
                                          eliminarComentario(entrada.id, comentario.id);
                                        }}
                                        className="w-full px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                                      >
                                        Eliminar comentario
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {comentarioEditando === comentario.id ? (
                                <div className="space-y-2">
                                  <textarea
                                    value={textoComentarioEdicion}
                                    onChange={(e) => setTextoComentarioEdicion(e.target.value)}
                                    maxLength={500}
                                    rows={3}
                                    className="w-full resize-y rounded-xl border border-[#E5E0D6] bg-white px-3 py-2 text-sm outline-none focus:border-[#789B82]"
                                  />
                                  <div className="flex flex-wrap gap-2">
                                    <button
                                      type="button"
                                      onClick={() => guardarEdicionComentario(entrada.id, comentario.id)}
                                      className="rounded-lg bg-[#42634B] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#34513C]"
                                    >
                                      Guardar cambios
                                    </button>
                                    <button
                                      type="button"
                                      onClick={cancelarEdicionComentario}
                                      className="rounded-lg px-3 py-2 text-xs font-semibold text-[#647067] transition hover:bg-[#EDE9E1]"
                                    >
                                      Cancelar
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <p className="whitespace-pre-wrap break-words text-sm leading-6 text-[#25272B]">
                                  {comentario.contenido}
                                </p>
                              )}

                              <div className="mt-3 flex flex-wrap items-center gap-4">
                                <button
                                  type="button"
                                  onClick={() => reaccionarComentario(entrada.id, comentario.id)}
                                  className={`flex items-center gap-1.5 text-xs font-semibold transition ${
                                    comentario.reaccionaste
                                      ? "text-rose-600"
                                      : "text-[#858B83] hover:text-rose-600"
                                  }`}
                                >
                                  <Heart
                                    size={15}
                                    fill={comentario.reaccionaste ? "currentColor" : "none"}
                                  />
                                  {comentario.reaccionaste ? "Te gusta" : "Me gusta"}
                                  · {comentario.reacciones || 0}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    const clave = comentario.id + "-raiz";
                                    setRespondiendoA(respondiendoA === clave ? null : clave);
                                  }}
                                  className="flex items-center gap-1.5 text-xs font-semibold text-[#858B83] transition hover:text-[#42634B]"
                                >
                                  <MessageCircle size={15} />
                                  Responder
                                </button>
                              </div>

                              {respondiendoA === comentario.id + "-raiz" && (
                                <form
                                  onSubmit={(e) => {
                                    e.preventDefault();
                                    responderComentario(entrada.id, comentario.id);
                                  }}
                                  className="mt-3 flex flex-col gap-2 sm:flex-row"
                                >
                                  <input
                                    type="text"
                                    value={textosRespuesta[comentario.id + "-raiz"] || ""}
                                    onChange={(e) =>
                                      setTextosRespuesta((actuales) => ({
                                        ...actuales,
                                        [comentario.id + "-raiz"]: e.target.value
                                      }))
                                    }
                                    placeholder="Escribe una respuesta..."
                                    maxLength={500}
                                    className="min-w-0 flex-1 rounded-xl border border-[#E5E0D6] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#789B82]"
                                  />
                                  <button
                                    type="submit"
                                    disabled={!(textosRespuesta[comentario.id + "-raiz"] || "").trim()}
                                    className="rounded-xl bg-[#42634B] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#34513C] disabled:cursor-not-allowed disabled:opacity-50"
                                  >
                                    Enviar
                                  </button>
                                </form>
                              )}

                              {(comentario.respuestas || []).length > 0 && (
                                <div className="mt-3 ml-3 space-y-3 border-l-2 border-[#DCE9DC] pl-3 sm:ml-5">
                                  {renderizarRespuestas(
                                    comentario.respuestas,
                                    entrada.id,
                                    comentario.id
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          comentarPublicacion(entrada.id);
                        }}
                        className="flex flex-col gap-2 sm:flex-row"
                      >
                        <input
                          type="text"
                          value={comentariosTexto[entrada.id] || ""}
                          onChange={(e) =>
                            setComentariosTexto((actuales) => ({
                              ...actuales,
                              [entrada.id]: e.target.value
                            }))
                          }
                          placeholder="Escribe un comentario..."
                          maxLength={500}
                          className="min-w-0 flex-1 rounded-xl border border-[#E5E0D6] bg-[#FAF9F6] px-4 py-3 text-sm outline-none transition focus:border-[#789B82]"
                        />
                        <button
                          type="submit"
                          disabled={!(comentariosTexto[entrada.id] || "").trim()}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#142D27] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#294B3D] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Comentar <Send size={14} />
                        </button>
                      </form>
                    </div>
                  </article>
                ))
              )}
            </section>
          </div>

          <aside className="space-y-5">
            <section className="rounded-[2rem] border border-[#E5E0D6] bg-white p-6">
              <div className="mb-4 flex items-center gap-3">
                <Leaf size={21} className="text-[#789B82]" />
                <h3 className="font-serif text-xl text-[#142D27]">Acuerdos de convivencia</h3>
              </div>
              <ul className="space-y-4 text-sm leading-6 text-[#66766B]">
                <li className="flex gap-3"><Heart size={17} className="mt-1 shrink-0 text-[#789B82]" /> Escucha sin juzgar las experiencias de los demás.</li>
                <li className="flex gap-3"><ShieldCheck size={17} className="mt-1 shrink-0 text-[#789B82]" /> Respeta la privacidad y evita compartir información personal de terceros.</li>
                <li className="flex gap-3"><Users size={17} className="mt-1 shrink-0 text-[#789B82]" /> Construye conversaciones basadas en empatía.</li>
              </ul>
            </section>

            <section className="rounded-[2rem] bg-[#EAE6F2] p-6">
              <Sparkles size={22} className="mb-4 text-[#655783]" />
              <h3 className="font-serif text-xl text-[#51466F]">Un recordatorio</h3>
              <p className="mt-3 text-sm leading-6 text-[#625B72]">
                Pedir apoyo no te hace débil. Compartir lo que sientes puede ser el primer paso para sentirte acompañado.
              </p>
            </section>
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














