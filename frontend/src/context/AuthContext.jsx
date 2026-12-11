import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    // Register user
    const register = async (userData) => {
        const response = await api.post(
            "/auth/register", userData
        );
        return response.data;
    };

    // Login user
    const login = async (userData) => {
        const response = await api.post(
            "/auth/login", userData
        );

        const newToken = response.data.token;

        localStorage.setItem("token", newToken);
        setToken(newToken);

        return response.data;
    };

    // Logout user
    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                isAuthenticated: !!token,
                register,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);