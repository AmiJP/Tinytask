
import axios from "axios";
import { baseURL } from "./url";

const axiosConfig = {
  baseURL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 10000,
  withCredentials: true,
};

export const axiosClient = axios.create(axiosConfig);
