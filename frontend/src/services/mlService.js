import axios from "axios";

export const predictCareer = async (data, token) => {
  return await axios.post(
    "http://localhost:5000/api/predict",
    data,
    { headers: { Authorization: `Bearer ${token}` } }
  );
};
