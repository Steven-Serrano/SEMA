import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Play, Pause, RotateCcw, Wind,
  Leaf, Clock, Heart, Sparkles, CheckCircle2
} from "lucide-react";
import bienestarService from "../services/bienestar";

const duraciones = [1, 3, 5, 10];

const ejercicios = [
  {
    id: "calma",
    nombre: "Respiración tranquila",
    descripcion: "Una respiración suave para recuperar la calma.",
    fases: [
      { nombre: "Inhala", segundos: 4 },
      { nombre: "Sostén", segundos: 2 },
      { nombre: "Exhala", segundos: 6 }
    ]
  },
  {
    id: "profunda",
    nombre: "Respiración profunda",
    descripcion: "Un ejercicio para liberar tensión.",
    fases: [
      { nombre: "Inhala", segundos: 4 },
      { nombre: "Sostén", segundos: 7 },
      { nombre: "Exhala", segundos: 8 }
    ]
  },
  {
    id: "cuadrada",
    nombre: "Respiración cuadrada",
    descripcion: "Equilibra tu respiración paso a paso.",
    fases: [
      { nombre: "Inhala", segundos: 4 },
      { nombre: "Sostén", segundos: 4 },
      { nombre: "Exhala", segundos: 4 },
      { nombre: "Descansa", segundos: 4 }
    ]
  }
];

export default function Meditacion() {
  const [duracion, setDuracion] = useState(3);
  const [restante, setRestante] = useState(180);
  const [ejercicio, setEjercicio] = useState(ejercicios[0]);
  const [iniciada, setIniciada] = useState(false);
  const [activa, setActiva] = useState(false);
  const [completada, setCompletada] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const registrada = useRef(false);

  const totalSegundos = duracion * 60;
  const progreso = ((totalSegundos - restante) / totalSegundos) * 100;

  const tiempo = `${Math.floor(restante / 60)
    .toString().padStart(2, "0")}:${(restante % 60)
    .toString().padStart(2, "0")}`;

  const ciclo = ejercicio.fases.reduce(
    (total, fase) => total + fase.segundos, 0
  );

  const tiempoCiclo = (totalSegundos - restante) % ciclo;

  let acumulado = 0;
  let faseActual = ejercicio.fases[0];

  for (const fase of ejercicio.fases) {
    if (tiempoCiclo < acumulado + fase.segundos) {
      faseActual = fase;
      break;
    }
    acumulado += fase.segundos;
  }

  const segundosFase = Math.max(
    1,
    faseActual.segundos - (tiempoCiclo - acumulado)
  );

  useEffect(() => {
    if (!activa) return;

    const intervalo = setInterval(() => {
      setRestante(actual => {
        if (actual <= 1) {
          clearInterval(intervalo);
          setActiva(false);
          setCompletada(true);
          return 0;
        }

        return actual - 1;
      });
    }, 1000);

    return () => clearInterval(intervalo);
  }, [activa]);

  useEffect(() => {
    if (!completada || registrada.current) return;

    registrada.current = true;
    setGuardando(true);

    bienestarService.registrarMeditacion()
      .then(() => {
        setMensaje("¡Excelente! Tu sesión quedó registrada.");
      })
      .catch(() => {
        setMensaje(
          "Terminaste tu sesión, pero no pudimos registrar el resultado en el servidor."
        );
      })
      .finally(() => setGuardando(false));
  }, [completada]);

  function cambiarDuracion(valor) {
    setDuracion(valor);
    setRestante(valor * 60);
    setActiva(false);
    setIniciada(false);
    setCompletada(false);
    registrada.current = false;
    setMensaje("");
  }

  function cambiarEjercicio(id) {
    const seleccionado = ejercicios.find(item => item.id === id);
    if (!seleccionado) return;

    setEjercicio(seleccionado);
    reiniciar();
  }

  function reiniciar() {
    setActiva(false);
    setIniciada(false);
    setCompletada(false);
    setRestante(duracion * 60);
    registrada.current = false;
    setMensaje("");
  }

  function iniciar() {
    if (completada) reiniciar();
    setIniciada(true);
    setActiva(true);
    setMensaje("");
  }

  const circulo = 2 * Math.PI * 110;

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
            <Leaf size={17} />
            TU ESPACIO DE BIENESTAR
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Un momento para ti.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#78877E] sm:text-base">
            Respira, desconéctate un momento y regálate un espacio
            para escuchar cómo te sientes.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">

          <section className="rounded-[30px] border border-[#E8E9DF] bg-white p-5 shadow-sm sm:p-9">

            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#8A9B8D]">
                  SESIÓN DE MEDITACIÓN
                </p>
                <h2 className="mt-1 text-xl font-bold">
                  Encuentra tu ritmo
                </h2>
              </div>

              <div className="rounded-2xl bg-[#EDF3EC] p-3 text-[#63866B]">
                <Wind size={23} />
              </div>
            </div>

            <div className="flex flex-col items-center">

              <div className="relative flex h-[270px] w-[270px] items-center justify-center">

                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 240 240">
                  <circle
                    cx="120"
                    cy="120"
                    r="110"
                    fill="none"
                    stroke="#EDF1EA"
                    strokeWidth="7"
                  />

                  <circle
                    cx="120"
                    cy="120"
                    r="110"
                    fill="none"
                    stroke="#71977B"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={circulo}
                    strokeDashoffset={circulo * (1 - progreso / 100)}
                    className="transition-all duration-1000"
                  />
                </svg>

                <div className="relative flex h-48 w-48 flex-col items-center justify-center rounded-full bg-[#F0F5EF]">
                  <span className="text-5xl font-semibold tracking-tight text-[#315C43]">
                    {tiempo}
                  </span>

                  <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#91A294]">
                    {completada ? "Completada" : activa ? "En sesión" : "Tu tiempo"}
                  </span>

                  <Heart
                    size={19}
                    className="mt-3 text-[#86A48A]"
                  />
                </div>
              </div>

              <div className="mt-5 text-center">
                <p className="text-xl font-bold text-[#42694D]">
                  {completada ? "¡Lo lograste!" : iniciada ? faseActual.nombre : "Respira a tu ritmo"}
                </p>

                <p className="mt-2 text-sm text-[#89958B]">
                  {completada
                    ? "Has dedicado este tiempo a tu bienestar."
                    : iniciada
                      ? `${segundosFase} segundos`
                      : "No tienes que apresurarte."}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3">

                {!activa ? (
                  <button
                    onClick={iniciar}
                    disabled={guardando}
                    className="flex items-center gap-2 rounded-2xl bg-[#52785C] px-7 py-3.5 font-semibold text-white shadow-md transition hover:bg-[#3E6549] disabled:opacity-50"
                  >
                    <Play size={18} />
                    {completada ? "Repetir sesión" : iniciada ? "Continuar" : "Comenzar"}
                  </button>
                ) : (
                  <button
                    onClick={() => setActiva(false)}
                    className="flex items-center gap-2 rounded-2xl bg-[#52785C] px-7 py-3.5 font-semibold text-white shadow-md transition hover:bg-[#3E6549]"
                  >
                    <Pause size={18} />
                    Pausar
                  </button>
                )}

                <button
                  onClick={reiniciar}
                  className="flex items-center gap-2 rounded-2xl border border-[#E1E8DF] px-5 py-3.5 font-semibold text-[#66816A] transition hover:bg-[#F2F6F0]"
                >
                  <RotateCcw size={17} />
                  Reiniciar
                </button>
              </div>

              {mensaje && (
                <div className="mt-6 flex max-w-md items-start gap-2 rounded-xl bg-[#EDF4EC] p-4 text-sm leading-5 text-[#52765D]">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  {mensaje}
                </div>
              )}
            </div>
          </section>

          <aside className="space-y-6">

            <section className="rounded-[28px] border border-[#E8E9DF] bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <Clock className="text-[#78977D]" size={21} />
                <h2 className="font-bold">Duración</h2>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {duraciones.map(valor => (
                  <button
                    key={valor}
                    onClick={() => cambiarDuracion(valor)}
                    disabled={iniciada && !completada}
                    className={`rounded-xl py-3 text-sm font-bold transition ${
                      duracion === valor
                        ? "bg-[#557A60] text-white shadow-sm"
                        : "bg-[#F1F4EF] text-[#748A77] hover:bg-[#E6ECE3]"
                    } disabled:cursor-not-allowed disabled:opacity-50`}
                  >
                    {valor}m
                  </button>
                ))}
              </div>

              <p className="mt-4 text-xs leading-5 text-[#96A097]">
                Elige cuánto tiempo quieres dedicarte hoy.
              </p>
            </section>

            <section className="rounded-[28px] border border-[#E8E9DF] bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <Wind className="text-[#78977D]" size={21} />
                <h2 className="font-bold">Ejercicios de respiración</h2>
              </div>

              <div className="space-y-3">
                {ejercicios.map(item => (
                  <button
                    key={item.id}
                    onClick={() => cambiarEjercicio(item.id)}
                    disabled={activa}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      ejercicio.id === item.id
                        ? "border-[#92AE91] bg-[#F0F5EF]"
                        : "border-[#ECEEE8] bg-white hover:bg-[#F8F9F6]"
                    } disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    <p className="text-sm font-bold text-[#48674D]">
                      {item.nombre}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#8B978C]">
                      {item.descripcion}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-[28px] bg-[#E9EFE6] p-6">
              <Sparkles size={22} className="mb-3 text-[#779477]" />
              <h3 className="font-bold text-[#49684E]">
                Recuerda
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#718474]">
                No necesitas hacerlo perfecto. Cada pequeño momento
                que dedicas a ti también cuenta.
              </p>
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
