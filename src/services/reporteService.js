import axios from "axios";

const API = `${import.meta.env.VITE_API_URL}/api/reportes`;

const obtenerReporte = (periodo) =>

    axios.get(API, {

        params: {

            periodo

        }

    });

export default {

    obtenerReporte

};