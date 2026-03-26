import { prisma } from "../config/db.js";

export const addMovie = async (req, res) => {
  const {
    title,
    overview,
    createdBy,
    poster_url,
    genres,
    released_year,
    runtime,
  } = req.body;

  if (!title || !overview || !createdBy || !genres || !released_year) {
    return res.status(400).json({
      message: "All the fields are required",
    });
  }
  const done = await prisma.movie.create({
    data: {
      title,
      overview,
      createdBy,
      poster_url,
      genres,
      released_year,
      runtime,
    },
  });
  res.json({
    message: "Success",
    data: done,
  });
};
export const getMovies = (req, res) => {
  const data = prisma.movie.fields;
  res.json({ data: data });
};
