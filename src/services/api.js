import axios from 'axios'

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/v1/auth/",
    headers: {
        "Content-Type": "application/json",
    }
});

api.interceptors.request.use((config) => {
    const publicEndpoints = ['/login', '/signup'];
    const isPublic = publicEndpoints.some(endpoint => config.url.includes(endpoint));

    if (!isPublic) {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Token ${token}`;
        }
    }

    return config;
});



export const login = (credentials) => api.post('/login', credentials)
export const signup = (userdata) => api.post('/signup', userdata)
export const logout = () => api.post('/logout')

export default api;