import { z } from "zod";

export const genreSchema = z.object({
  genreName: z
    .string()
    .min(3, { message: "Title must be at least 3 character long" })
    .max(500, { message: "Title must be up to 500 characters." })
    .refine((val) => val.trim() !== "", {
      message: "Title cannot be blank",
    }),
});
