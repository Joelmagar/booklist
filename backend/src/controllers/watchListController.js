import { prisma } from "../config/db.js";

export const addWatchList = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;
  if (!movieId) {
    return res.status(400).json({
      message: "All the required fields are needed.",
    });
  }
  const movie = await prisma.movie.findUnique({
    where: { id: movieId },
  });

  if (!movie) {
    return res.status(404).json({
      message: "The movie doesnot exist.",
    });
  }
  const existingInWatchList = await prisma.watchListItems.findUnique({
    where: {
      userId_movieId: {
        userId: req.user.id,
        movieId,
      },
    },
  });
  if (existingInWatchList) {
    return res.status(400).json({
      message: "The movie already exists in the watchlist.",
    });
  }
  const watchlistItem = await prisma.watchListItems.create({
    data: {
      userId: req.user.id,
      movieId,
      status: status || "Planned",
      notes,
      rating,
    },
  });
  res.status(201).json({
    status: "Success",
    data: watchlistItem,
  });
};

export const getWatchList = async (req, res) => {
  const data = await prisma.watchListItems.findMany();
  return res.json({
    data: data,
  });
};

export const deleteWatchList = async (req, res) => {
  const id = req.params.id;

  const validId = await prisma.watchListItems.findUnique({
    where: {
      id: id,
    },
  });
  if (!id || !validId) {
    return res.json({ message: "No valid watchlist id provided." });
  }
  if (validId.userId !== req.user.id) {
    return res.json({ message: "User can only delete their own watchlist." });
  }
  const deletedWatchList = await prisma.watchListItems.delete({
    where: {
      id: id,
    },
  });
  return res.json({
    status: "Success",
    data: deletedWatchList.id,
  });
};
