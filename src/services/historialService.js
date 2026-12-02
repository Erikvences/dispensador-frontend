import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const listar = () => {

    return axios.get(`${API}/api/admin/historial`);

};

export default {

    listar

};