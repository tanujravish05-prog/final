import { createContext, useContext, useState } from "react";
import axios from "axios";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('nf_user');
      return raw ? JSON.parse(raw).user : null;
    } catch {
      return null;
    }
  });

  const login = async (email, password) => {
    try {
      const res = await api.post(
        "/auth/login",
        { email, password }
      );

      return res.data.user; // ✅ return user for OTP page
    } catch (err) {
      throw new Error(err.response?.data?.message || "Login failed");
    }
  };

  const register = async (name, email, password) => {
    try {
      const res = await api.post(
        "/auth/register",
        { name, email, password }
      );
      return res.data.user;
    } catch (err) {
      throw new Error(err.response?.data?.message || "Registration failed");
    }
  };

  const verifyOtp = async (email, otp) => {
    try {
      const res = await api.post(
        "/auth/verify-otp",
        { email, otp }
      );
      return res.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || "OTP verification failed");
    }
  };

  const logout = () => {
    localStorage.removeItem('nf_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, register, verifyOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);