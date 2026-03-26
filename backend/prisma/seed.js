import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

const userId = "186ac113-dbe3-4ac6-9d93-06d051188f03";
const movies = [
  {
    title: "The kite runner",
    overview: " The amazing book of the book of amazing.",
    createdBy: userId,
    poster_url: "https://peace.com.com",
    genres: ["Crime", "Thrill"],
    released_year: 2025,
    runtime: 150,
  },
  {
    title: "The kipe thunner",
    overview: " The amazing book of the book of amazing.",
    createdBy: userId,
    poster_url: "https://peace.com.com",
    genres: ["Crime", "Thrill"],
    released_year: 2025,
    runtime: 150,
  },
  {
    title: "The tite gunner",
    overview: " The amazing book of the book of amazing.",
    createdBy: userId,
    poster_url: "https://peace.com.com",
    genres: ["Crime", "Thrill"],
    released_year: 2025,
    runtime: 150,
  },
  {
    title: "The lite runner",
    overview: " The amazing book of the book of amazing.",
    createdBy: userId,
    poster_url: "https://peace.com.com",
    genres: ["Crime", "Thrill"],
    released_year: 2025,
    runtime: 150,
  },
  {
    title: "The site stunner",
    overview: " The amazing book of the book of amazing.",
    createdBy: userId,
    poster_url: "https://peace.com.com",
    genres: ["Crime", "Thrill"],
    released_year: 2025,
    runtime: 150,
  },
];

const main = async () => {
  console.log("Seeding data...");
  for (const movie of movies) {
    await prisma.movie.create({ data: movie });
    console.log(`Created movie ${movie.title}`);
  }
};

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    console.log("Seeding Completed.");
    await prisma.$disconnect();
  });
