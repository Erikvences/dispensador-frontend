import axios from "axios";

const API = `${import.meta.env.VITE_API_URL}/api/usuarios`;
const API_ADMIN = `${import.meta.env.VITE_API_URL}/api/admin`;

const usuarioService = {

    listar: () => axios.get(API),

    obtener: (id) =>
        axios.get(`${API}/${id}`),

    registrar: (usuario) =>
        axios.post(`${API}/registro`, usuario),

    actualizar: (usuario) =>
        axios.put(API, usuario),

    eliminar: (id) =>
        axios.delete(`${API}/${id}`),

    // R5: Incidencias
    obtenerIncidencias: (clvUsuario) =>
        axios.get(`${API_ADMIN}/usuarios/${clvUsuario}/incidencias`),

    obtenerConteoIncidencias: (clvUsuario) =>
        axios.get(`${API_ADMIN}/usuarios/${clvUsuario}/incidencias/conteo`),

    // R5: Bloqueos
    obtenerBloqueoVigente: (clvUsuario) =>
        axios.get(`${API_ADMIN}/usuarios/${clvUsuario}/bloqueos/vigente`),

    obtenerHistorialBloqueos: (clvUsuario) =>
        axios.get(`${API_ADMIN}/usuarios/${clvUsuario}/bloqueos/historial`),

    obtenerDatosR5: async (clvUsuario) => {
        const [incidencias, bloqueo] = await Promise.all([
            usuarioService.obtenerIncidencias(clvUsuario),
            usuarioService.obtenerBloqueoVigente(clvUsuario)
        ]);
        if (!Array.isArray(incidencias.data) || !bloqueo.data ||
            (bloqueo.data.bloqueado !== false && !bloqueo.data.clvBloqueo)) {
            throw new Error("Respuesta inválida al consultar incidencias y bloqueos");
        }
        return {
            incidencias: incidencias.data,
            bloqueo: bloqueo.data.bloqueado === false ? null : bloqueo.data
        };
    },

    bloquearUsuario: (clvUsuario, clvAdmin, motivo) =>
        axios.post(`${API_ADMIN}/usuarios/${clvUsuario}/bloquear`, { clvAdmin, motivo }),

    desbloquearUsuario: (clvUsuario) =>
        axios.delete(`${API_ADMIN}/usuarios/${clvUsuario}/desbloquear`)

};

export default usuarioService;
