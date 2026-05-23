import axios from "axios";
export const Http = axios.create({
    baseURL:'http://localhost:4002/api',
});

Http.interceptors.request.use((request)=>{
    const token = localStorage.getItem('token');
    request.headers['Authorization'] = `Bearer ${token}`;
    return request;
})