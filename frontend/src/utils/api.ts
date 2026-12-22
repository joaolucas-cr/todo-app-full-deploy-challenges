import axios from 'axios'

console.log(import.meta.env.BACKEND_URL)

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    timeout: 10000
})

export { api }