import axios from "axios";

const API_URL = "   https://foilable-imbricative-leota.ngrok-free.dev/api";

export const getBilletsByEvent = async (eventId) => {
  try {
    const response = await axios.get(`${API_URL}/evenement/${eventId}/billets`);
    return response.data.data;
  } catch (error) {
    console.error("Erreur lors du fetch des billets :", error);
    throw error;
  }
};
