import { z } from "zod";

export const addToWatchListSchema = z.object({
  movieId: z.string().uuid(),
  status: z
    .enum(["Planned", "Watching", "Completed", "Dropped"], {
      error: () => ({
        message: "Invalid status",
      }),
    })
    .optional(),
  rating: z.coerce
    .number()
    .int()
    .min(1, "Rating must be between 1 and 10")
    .max(10, "Rating must be between 1 and 10")
    .optional(),
  notes: z.string().optional(),
});
