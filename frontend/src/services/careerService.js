import axios from "axios";

const API = "http://localhost:5000/api";

export const fetchAllCareers = async () => {
  const res = await axios.get(`${API}/careers`);
  return res.data;
};

export const fetchCareerByTitle = async (title) => {
  const res = await axios.get(
    `${API}/careers/${encodeURIComponent(title)}`
  );
  return res.data;
};

export const askCareerAI = async (message, token) => {
  const res = await axios.post(
    `${API}/career-chat`,
    { message },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
