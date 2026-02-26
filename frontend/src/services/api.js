import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const startAgent = (data) => API.post("/run-agent", data);
export const getStatus = (runId) => API.get(`/status/${runId}`);
