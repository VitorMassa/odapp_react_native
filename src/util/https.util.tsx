import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 🔹 IMPORTANTE: troca isso pelo IP do teu backend
export const https = axios.create({
  baseURL: "http://10.0.2.2:8080/",
});

// Interceptor para pegar o token salvo no AsyncStorage
https.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});