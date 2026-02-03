import { createContext, useState, useEffect, useRef } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import { https } from "../util/https.util";
import { login } from "../interfaces/login.interface";

interface AuthContextType {
  token: string | null;
  user: login | null;
  login: (email: string, password: string) => Promise<boolean | string>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<login | null>(null);

  const userRef = useRef(user);

  // Carrega storage ao abrir o app
  useEffect(() => {
    const loadStorage = async () => {
      const storedToken = await AsyncStorage.getItem("token");
      const storedUser = await AsyncStorage.getItem("user");

      if (storedToken) setToken(storedToken);
      if (storedUser) setUser(JSON.parse(storedUser));
    };

    loadStorage();
  }, []);

  const checkTokenExpiration = () => {
    try {
      if (!userRef.current?.exp) return false;
      return Date.now() > userRef.current.exp * 1000;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    if (token) {
      https.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      AsyncStorage.setItem("token", token);

      try {
        const decodedUser: login = jwtDecode(token);
        setUser(decodedUser);
        AsyncStorage.setItem("user", JSON.stringify(decodedUser));
      } catch {
        setUser(null);
        AsyncStorage.removeItem("user");
      }

      const interval = setInterval(() => {
        if (checkTokenExpiration()) logout();
      }, 60000);

      return () => clearInterval(interval);
    } else {
      delete https.defaults.headers.common["Authorization"];
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("user");
    }
  }, [token]);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const login = async (email: string, password: string) => {
    try {
      const response = await https.post("auth", { email, password });
      setToken(response.data.token);
      console.log(response)
      return true;        // 👈 só retorna, NÃO navega
    } catch (error: any) {
      console.log("Erro login:", error);
      return error?.status || "erro";
    }
  };

  const logout = () => setToken(null);

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
