import axios from "axios";
import { authClient } from "@/lib/auth-client";




export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials:true,
    headers:{
        'Content-Type':'application/json'
    }
})
console.log("API BASE URL:", api.defaults.baseURL);

api.interceptors.request.use(
    async (config) => {
        const { data: session } = await authClient.getSession();

        if (session?.session?.token) {
            config.headers.Authorization = `Bearer ${session.session.token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);