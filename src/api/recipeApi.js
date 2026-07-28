import axios from "axios";

const recipeApi = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default recipeApi;