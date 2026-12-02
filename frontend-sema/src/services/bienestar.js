import axios from "axios";

const API = "/api/habitos";

export const bienestarService = {
  registrarMeditacion: () =>
    axios.post(`${API}/meditaciones`),

  registrarSueno: (datos) =>
    axios.post(`${API}/Sueno`, datos),

  obtenerSueno: () =>
    axios.get(`${API}/Sueno`),

  obtenerDiario: () =>
    axios.get(`${API}/diario`),

  guardarDiario: (contenido) =>
    axios.post(`${API}/diario`, { contenido }),

  editarDiario: (id, contenido) =>
    axios.put(`${API}/diario/${id}`, { contenido }),

  eliminarDiario: (id) =>
    axios.delete(`${API}/diario/${id}`),

  obtenerEstadisticasSemanales: () =>
    axios.get(`${API}/estadisticas-semanales`),

  obtenerResumenMensual: () =>
    axios.get(`${API}/resumen-mensual`),

  obtenerEstadosEmocionales: () =>
    axios.get("/api/estados-emocionales"),
};

export default bienestarService;
