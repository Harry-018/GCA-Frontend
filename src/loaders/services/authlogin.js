import api from "../../api/api";

export const authLogin = async (data) => {
  return api.post(`/api/auth/login`, data);
};

export const authLogout = async () => {
  return api.post(`/api/auth/logout`);
};
