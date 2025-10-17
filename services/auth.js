import api from "./api";

export const authService = {
  async login(userData) {
    const response = await api.post("/api/auth/login", userData);
    const { token, username, email, displayName } = response.data;

    localStorage.setItem("accessToken", token);
    localStorage.setItem("user", JSON.stringify({ username, email, displayName }));

    return response.data;
  },

  async register(userData) {
    const response = await api.post("/api/auth/register", userData);
    const { token, username, email, displayName } = response.data;

    localStorage.setItem("accessToken", token);
    localStorage.setItem("user", JSON.stringify({ username, email, displayName }));

    return response.data;
  },

  logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
  },

  getCurrentUser() {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated() {
    return !!localStorage.getItem("accessToken");
  },
};