import axios from "axios";




const api = axios.create({
    baseURL: import.meta.env.backend,
    withCredentials: true
})

export default api