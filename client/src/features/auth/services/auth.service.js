import api from "../../../lib/axios";

const loginWithGoogle = () => {
  window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
};

const getMe = async () => {
  const { data } = await api.get("/auth/me");
  return data.user;
};

const logout = async () => {
  const { data } = await api.post("/auth/logout");
  return data;
};

export { loginWithGoogle, getMe, logout };
