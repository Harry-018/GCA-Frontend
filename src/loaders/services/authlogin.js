import api from "../../api/api";

export const authLogin = async (data) => {
  return api.post(`/api/auth/login`, data);
};

export const authMe = async () => {
  return api.get(`/api/auth/me`);
};

export const authLogout = async () => {
  return api.post(`/api/auth/logout`);
};
