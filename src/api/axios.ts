import axios from 'axios';

const api = axios.create({
    baseURL: "http://192.168.20.159:9999/api",
});

export default api;