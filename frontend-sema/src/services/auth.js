import axios from "axios";

const API = "/api";

function guardarSesion(data, recordar = false) {
  const almacenamiento = recordar ? localStorage : sessionStorage;
  const otro = recordar ? sessionStorage : localStorage;

  otro.removeItem("sema_token");
  otro.removeItem("sema_user");

  const usuario = {
    id: data.usuario?.id || data.id || null,
    nombre: data.usuario?.nombre || data.nombre || "",
    email: data.usuario?.email || data.email || "",
    rol: data.usuario?.rol || data.rol || data.tipo || "",
    tipo: data.usuario?.tipo || data.tipo || data.rol || "",
    especialidad: data.especialidad || "",
  };

  almacenamiento.setItem("sema_token", data.token);
  almacenamiento.setItem("sema_user", JSON.stringify(usuario));

  return usuario;
}

export function obtenerToken() {
  return (
    localStorage.getItem("sema_token") ||
    sessionStorage.getItem("sema_token")
  );
}

export function obtenerUsuario() {
  const datos =
    localStorage.getItem("sema_user") ||
    sessionStorage.getItem("sema_user");

  if (!datos) return null;

  try {
    return JSON.parse(datos);
  } catch {
    cerrarSesion();
    return null;
  }
}

export function cerrarSesion() {
  localStorage.removeItem("sema_token");
  localStorage.removeItem("sema_user");
  sessionStorage.removeItem("sema_token");
  sessionStorage.removeItem("sema_user");
}

export async function iniciarSesionAprendiz(datos, recordar = false) {
  const respuesta = await axios.post(`${API}/auth/login`, {
    email: datos.email,
    password: datos.password,
  });

  guardarSesion(respuesta.data, recordar);
  return respuesta.data;
}

export async function iniciarSesionPsicologo(datos, recordar = false) {
  const respuesta = await axios.post(`${API}/auth-psicologo/login`, {
    email: datos.email,
    password: datos.password,
  });

  guardarSesion(respuesta.data, recordar);
  return respuesta.data;
}

export async function iniciarSesionAdmin(datos, recordar = false) {
  const respuesta = await axios.post(`${API}/auth-admin/login`, {
    email: datos.email,
    password: datos.password,
  });

  guardarSesion(respuesta.data, recordar);
  return respuesta.data;
}

export async function registrarAprendiz(datos) {
  const respuesta = await axios.post(`${API}/auth/registro`, {
    nombre: datos.nombre,
    documento: datos.documento,
    email: datos.correo,
    password: datos.password,
    numeroFicha: datos.numeroFicha,
    programaFormacion: datos.programaFormacion,
    telefono: datos.telefono,
    ciudad: datos.ciudad,
    fechaNacimiento: datos.fecha,
    genero: datos.genero,
  });

  return respuesta.data;
}

axios.interceptors.request.use((config) => {
  const token = obtenerToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
