// billetService.js
import api from "./axios";

export const getBilletsUtilisesByAdmin = async (adminId) => {
  const res = await api.get(`/billets/utilises/${adminId}`);
  return res.data;
};
