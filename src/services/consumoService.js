import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const getConsumoResumen = (clvUsuario) => {
    return axios.get(`${API}/api/historial/usuario/${clvUsuario}/resumen`);
};

const getBloqueoVigente = (clvUsuario) => {
    return axios.get(`${API}/api/bloqueos/usuario/${clvUsuario}`);
};

export default {
    getConsumoResumen,
    getBloqueoVigente
};
