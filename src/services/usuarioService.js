import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const usuarioService = {

    listar: () => axios.get(`${API}/api/usuarios`),

    obtener: (id) =>
        axios.get(`${API}/api/usuarios/${id}`),

    registrar: (usuario) =>
        axios.post(`${API}/api/usuarios/registro`, usuario),

    actualizar: (usuario) =>
        axios.put(`${API}/api/usuarios`, usuario),

    eliminar: (id) =>
        axios.delete(`${API}/api/usuarios/${id}`),

    // R5: Incidencias
    obtenerIncidencias: (clvUsuario) =>
        axios.get(`${API}/api/admin/usuarios/${clvUsuario}/incidencias`),

    obtenerConteoIncidencias: (clvUsuario) =>
        axios.get(`${API}/api/admin/usuarios/${clvUsuario}/incidencias/conteo`),

    // R5: Bloqueos
    obtenerBloqueoVigente: (clvUsuario) =>
        axios.get(`${API}/api/admin/usuarios/${clvUsuario}/bloqueos/vigente`),

    obtenerHistorialBloqueos: (clvUsuario) =>
        axios.get(`${API}/api/admin/usuarios/${clvUsuario}/bloqueos/historial`),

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
        axios.post(`${API}/api/admin/usuarios/${clvUsuario}/bloquear`, { clvAdmin, motivo }),

    desbloquearUsuario: (clvUsuario) =>
        axios.delete(`${API}/api/admin/usuarios/${clvUsuario}/desbloquear`)

};

export default usuarioService;
