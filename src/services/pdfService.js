import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/pdf";

export const unlockPdf = (file, password) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("password", password);

  return axios.post(`${API_URL}/unlock`, formData, {
    responseType: "blob",
  });
};

export const lockPdf = (file, password) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("password", password);

  return axios.post(`${API_URL}/lock`, formData, {
    responseType: "blob",
  });
};

export const imagesToPdf = (file) => {
  const formData = new FormData();
  // files.forEach((file) => formData.append("images", file));
  formData.append("images", file)

  return axios.post(`${API_URL}/images-to-pdf/convert`, formData, {
    responseType: "blob",
  });
};