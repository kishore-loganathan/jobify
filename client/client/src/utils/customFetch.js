import axios from "axios";

const customFetch = axios.create({
  baseURL: "/api/v1",
});
customFetch.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
        delete config.headers["Content-Type"];
  } else {
    config.headers["Content-Type"] = "application/json";
  }
  return config;
});

export default customFetch;
