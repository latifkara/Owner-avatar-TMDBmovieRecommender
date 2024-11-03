import axios from "axios";

class movieService {
  getMovies() {
    const axiosInstance = axios.create({
      baseURL: "http://localhost:8000/api",
      headers: {
        "Content-Type": "Application/json",
      },
    });

    axiosInstance.interceptors.request.use(
      (config) => {
          const token = localStorage.getItem("access_token");
          console.log("token: "+token);
          if (token) {
            config.headers.Authorization =
              `Bearer ${token}`;
            console.log("config: " + config);
          }
          return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    const fetchMovies = async () => {
      try {
        const response = await axiosInstance.get("/movies");
        return response;
      } catch (error) {
        return error.response ? error.response.data : "Error fetching movies";
      }
    };
    return fetchMovies();
  }

  postMovies(movieData) {
    const axiosInstance = axios.create({
      baseURL: "http://localhost:8000/api",
      headers: {
        "Content-Type": "Application/json",
      },
    });

    // Add token to the headers if available
    axiosInstance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("access_token");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
    // POST method to send movie data
    const postMovie = async () => {
      try {
        const response = await axiosInstance.post("/movie/", movieData);
        return response;
      } catch (error) {
        return error.response ? error.response.data : "Error posting movie data";
      }
    };

    // Call the postMovie method with example data
    return postMovie();
}

  /*
  postMovies(movie) {
    fetch('http://localhost:8000/api/movie/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        //title: movie.title,
        movieId: movie.movieId,
        rating: movie.rating,
        userId: movie.userId
      }),
    })
    .then(response => response.json())
    .then(data => {
      console.log('Success:', data);
    })
    .catch((error) => {
      console.error('Error:', error);
    });  
  }
  */
}

export default movieService;
