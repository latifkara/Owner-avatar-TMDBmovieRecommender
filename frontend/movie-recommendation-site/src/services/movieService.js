// movieService.js
import axios from "axios";

class MovieService {
  constructor() {
    this.axiosInstance = axios.create({
      baseURL: "http://localhost:8000/api",
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Add interceptor
    this.axiosInstance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("access_token");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
  }

  async getMovies() {
    try {
      const response = await this.axiosInstance.get("/movies/", { params: { limit: 20 } });
      console.log("response: ", response)
      return response;
    } catch (error) {
      console.error("Error fetching movies:", error);
      return error.response ? error.response.data : "Error fetching movies";
    }
  }

  async postMovies(movieData) {
    try {
      console.log("movie post: ", movieData);
      const response = await this.axiosInstance.post("/movie/", movieData);
      return response.data;
    } catch (error) {
      if (error.response) {
        console.error("Error response status:", error.response.status);
        console.error("Error response data:", error.response.data);
        console.error("Error response headers:", error.response.headers);
      } else if (error.request) {
        console.error("No response received:", error.request);
      } else {
        console.error("Error setting up request:", error.message);
      }
      return error.response ? error.response.data : "Error posting movie data";
    
    }
  }
}

export default new MovieService();  
