const express = require("express");
const app = express();
const z = require("zod");
const cors = require("cors");
const process = require("process");
const allowedOrigin = ["http://localhost:3000"];
const movies = require("./movies.json");
const { movieShemaParse } = require("./movieShema");
const crypto = require("crypto");

app.disable("x-powered-by");

app.use(express.json());
app.use(
  cors({
    origin: (origin, callback) => {
      if (allowedOrigin.includes(origin)) {
        return callback(null, true);
      }
      if (!origin) {
        return callback(null, true);
      }

      return callback(new Error("CORS not allowed"), false);
    },
    methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
  })
);

app.get("/", (req, res) => {
  res.json({ message: "Welcome To movies page" });
});

app.get("/movies", (req, res) => {
  const { genre } = req.query;
  if (genre) {
    const filterMovies = movies.filter((movie) => movie.genre.includes(genre));
    return res.json(filterMovies);
  }
  return res.json(movies);
});

app.get("/movies/:id", (req, res) => {
  const movieID = req.params.id;
  if (!movieID) {
    return res.status(404).json({ messsageError: "Movie not found" });
  }
  const movieFinded = movies.find((movie) => movie.id === movieID);

  if (movieFinded) {
    return res.status(200).json(movieFinded);
  }
  return res.status(404).json({ messsageError: "Movie not found" });
});

app.post("/movies", (req, res) => {
  const result = movieShemaParse(req.body);

  if (!result.success) {
    return res.status(400).json(result.error);
  }
  const movie = {
    id: crypto.randomUUID(),
    ...req.body,
  }
  movies.push(movie);
  res.status(201).json({ message: "Movie created" });
}) ;

app.path("/movies/:id", (req, res) => {
  const movieID = req.params.id;

  const movieIndex = movies.findIndex((movie) => movie.id === movieID);
  if (movieIndex < 0) {
    return res.status(404).json({ message: "Movie not found" });
  }
  const movie = movies[movieIndex];
  movies[movieIndex] = { ...movie, ...req.body };
  res.json(movies[movieIndex]);
})

const PORT = process.env.PORT ?? 3500;
app.listen(PORT, () => {
  console.log("====================================");
  console.log("is running on port", `http://localhost:${PORT}`);
  console.log("====================================");
});
