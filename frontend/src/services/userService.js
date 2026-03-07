import axios from "axios";

export const saveProfile = async (data, token) => {
  const res = await axios.put(
    "http://localhost:5000/api/users/profile",
    data,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const getMe = async (token) => {
  const res = await axios.get(
    "http://localhost:5000/api/users/me",
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
