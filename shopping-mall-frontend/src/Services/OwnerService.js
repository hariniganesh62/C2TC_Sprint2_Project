import axios from "axios";

const BASE_URL = "http://localhost:8080/api/shopowners"; // 👈 Change to match your backend port

export const addOwner = (owner) => axios.post(BASE_URL, owner);

export const getOwners = () => axios.get(BASE_URL);

export const getOwnerById = (id) => axios.get(`${BASE_URL}/${id}`);

export const updateOwner = (id, owner) => axios.put(`${BASE_URL}/${id}`, owner);

export const deleteOwner = (id) => axios.delete(`${BASE_URL}/${id}`);
