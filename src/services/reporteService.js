import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const obtenerReporte = (periodo) =>

    axios.get(`${API}/api/reportes`, {

        params: {

            periodo

        }

    });

export default {

    obtenerReporte

};