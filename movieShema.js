const z = require("zod");

const moviehSchema = z.object({
  title: z.string().min(1),
  year: z.number().min(1888).max(new Date().getFullYear()),
  director: z.string().min(1),
  duration: z.number().min(1),
  poster: z.string().url(),
  genre: z
    .array(
      z.enum([
        "Action",
        "Adventure",
        "Animation",
        "Comedy",
        "Crime",
        "Documentary",
        "Drama",
        "Family",
        "Fantasy",
        "History",
        "Horror",
        "Music",
        "Mystery",
        "Romance",
        "Science Fiction",
        "TV Movie",
        "Thriller",
        "War",
        "Western",
      ])
    )
    .min(1),
  rate: z.number().min(0).max(10),
});

function movieShemaParse(movie) {
  return moviehSchema.safeParse(movie);
}
function movieShemaParseUpdate(movie) {
  return moviehSchema.partial.safeParse(movie);
}

module.exports = { movieShemaParse, movieShemaParseUpdate };
