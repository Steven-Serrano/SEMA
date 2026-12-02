import axios from 'axios';

const rawUrl = import.meta.env.VITE_API_URL || '';
const API_BASE_URL = rawUrl ? `${rawUrl}/api` : '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  loginPsicologo: (credentials) => api.post('/auth-psicologo/login', credentials),
  loginAdmin: (credentials) => api.post('/auth-admin/login', credentials),
  register: (data) => api.post('/auth/registro', data),
  recuperar: (email) => api.post('/auth/recuperar', { email }),
  resetPassword: (data) => api.post('/auth/reset-password', data),
  getProfile: () => api.get('/usuarios/perfil'),
  updateProfile: (data) => api.put('/usuarios/perfil', data),
  uploadAvatar: (formData) => api.put('/usuarios/subir-foto', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  changePassword: (data) => api.put('/usuarios/cambiar-password', data),
};

export const habitosService = {
  getResumenMensual: (pacienteId) => {
    const url = pacienteId ? `/habitos/resumen-mensual?paciente=${pacienteId}` : '/habitos/resumen-mensual';
    return api.get(url);
  },
  getDiario: () => api.get('/habitos/diario'),
  crearEntradaDiario: (data) => api.post('/habitos/diario', { contenido: data.contenido }),
  editarEntradaDiario: (id, data) => api.put(`/habitos/diario/${id}`, { contenido: data.contenido }),
  eliminarEntradaDiario: (id) => api.delete(`/habitos/diario/${id}`),
  registrarMeditacion: () => api.post('/habitos/meditaciones', {}),
  registrarSueno: (data) => api.post('/habitos/sueno', { horas: data.horas, calidad: data.calidad, motivo: data.motivo }),
  getSuenoHoy: () => api.get('/habitos/sueno'),
  getEstadosEmocionales: (pacienteId) => {
    const url = pacienteId ? `/estados-emocionales?paciente=${pacienteId}` : '/estados-emocionales';
    return api.get(url);
  },
  registrarEstadoEmocional: (data) => api.post('/estados-emocionales', { estado: data.estado, descripcion: data.descripcion }),
};

export const citasService = {
  getPsicologos: () => api.get('/psicologos/directorio'),
  getDisponibilidad: (psicologoId, fecha) => api.get(`/citas/disponibilidad/${psicologoId}?fecha=${fecha}`),
  crearCita: (data) => api.post('/citas', data),
  getCitasUsuario: () => api.get('/citas'),
  cancelarCita: (id) => api.put(`/citas/${id}/cancelar`),
  getCitasPsicologo: () => api.get('/citas'),
  actualizarEstadoCita: (id, estado) => api.put(`/citas/${id}/estado`, { estado }),
};

export const pacientesService = {
  getPacientes: () => api.get('/usuarios/pacientes'),
};

export const comunidadService = {
  getPosts: () => api.get('/comunidad'),
  crearPost: (data) => api.post('/comunidad', data),
  likePost: (id) => api.post(`/comunidad/${id}/like`),
  getComentarios: (postId) => api.get(`/comunidad/${postId}/comentarios`),
  crearComentario: (postId, data) => api.post(`/comunidad/${postId}/comentarios`, data),
};

export const chatService = {
  getChats: () => api.get('/chats'),
  crearChat: (data) => api.post('/chats', data),
  getMensajes: (chatId) => api.get(`/mensajes/${chatId}`),
  enviarMensaje: (chatId, data) => api.post(`/mensajes/${chatId}`, { contenido: data.contenido }),
};

export const notificacionesService = {
  getNotificaciones: (esPsicologo) => api.get(esPsicologo ? '/notificaciones/psicologo' : '/notificaciones'),
  marcarLeida: (id) => api.put(`/notificaciones/${id}/leida`),
  eliminarNotificacion: (id) => api.delete(`/notificaciones/${id}`),
};

export const sosService = {
  enviarAlerta: (data) => api.post('/chats/sos', data),
};

export const adminService = {
  getEstadisticas: () => api.get('/admin/estadisticas'),
  crearPsicologo: (data) => api.post('/admin/crear-psicologo', data),
  aprobarPsicologo: (id) => api.put(`/admin/psicologos/${id}/aprobar`),
  crearAdmin: (data) => api.post('/admin/crear-admin', data),
};

export default api;