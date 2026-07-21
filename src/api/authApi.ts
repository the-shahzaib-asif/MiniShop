import axios from "axios";

export const api = axios.create({
    baseURL: 'https://dummyjson.com',
  timeout: 15000,
});

export const loginUser = async (username: string, password: string) => {
  
     const res= await api.post('/auth/login', { username, password });
     return res.data;

};
