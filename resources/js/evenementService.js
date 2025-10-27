import axios from "axios";

const API_URL = "https://westminster-webmaster-participation-moved.trycloudflare.com/api"; // adapte si besoin

export const getOrganisateurEvents = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/organisateur/${userId}/evenements`);
    return response.data.data; // car on a mis 'data' dans le controller
  } catch (error) {
    console.error("Erreur lors du fetch des événements :", error);
    throw error;
  }
};
