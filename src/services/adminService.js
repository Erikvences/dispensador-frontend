import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const dashboard = () => {

    return axios.get(`${API}/api/admin/dashboard`);

};

const getDispensador = () => {
    return axios.get(`${API}/api/dispensador`);
};

const updateDispensador = (payload) => {
    return axios.put(`${API}/api/dispensador`, payload);
};

const notifications = () => {
    return axios.get(`${API}/api/notificaciones`);
};

const markNotificationRead = (id) => {
    return axios.put(`${API}/api/notificaciones/${id}/leer`);
};

export default {

    dashboard

    , getDispensador, updateDispensador, notifications, markNotificationRead

};