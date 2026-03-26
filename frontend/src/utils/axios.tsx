import axios from "axios";

export default axios.create({
  baseURL: "https://api.clubcanva.com/api/v1",
});
export const axiosPrivate = axios.create({
  baseURL: "https://api.clubcanva.com/api/v1",
});
