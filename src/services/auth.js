import api from "./api";

export async function login(username, password) {
  try {
    const res = await api.post("/auth/login", { username, password });
    if (res.data.token) {
      localStorage.setItem("token", res.data.token);
    }
    return res.data;
  } catch (err) {
    console.error("Login failed:", err.response?.data || err.message);
    throw new Error(err.response?.data?.message || "Login failed. Please try again.");
  }
}

export async function register(username, password) {
  try {
    const res = await api.post("/auth/register", { username, password });
    return res.data;
  } catch (err) {
    console.error("Registration failed:", err.response?.data || err.message);
    throw new Error(err.response?.data?.message || "Registration failed. Please try again.");
  }
}

export function getToken() {
  return localStorage.getItem("token");
}

export function logout() {
  localStorage.removeItem("token");
}
