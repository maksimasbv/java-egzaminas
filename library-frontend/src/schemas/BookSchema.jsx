import { z } from "zod";

export const bookSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(500, "Title must be up to 500 characters.")
    .refine((val) => val.trim() !== "", {
      message: "Title cannot be blank",
    }),

  coverUrl: z.string().refine(
    (val) => {
      try {
        new URL(val);
        return true;
      } catch {
        return false;
      }
    },
    {
      message: "Cover URL must be a valid URL",
    }
  ),

  author: z
    .string()
    .min(1, "Author is required")
    .max(500, "Author must be up to 500 characters.")
    .refine((val) => val.trim() !== "", {
      message: "Author cannot be blank",
    }),

  isbn: z
    .string()
    .min(1, "ISBN is required")
    .max(500, "ISBN must be up to 500 characters.")
    .refine((val) => val.trim() !== "", {
      message: "ISBN cannot be blank",
    }),

  pages: z.coerce
    .number("Pages amount must be a number")
    .positive("Pages amoont must be a positive number"),

  genreId: z.string().min(1, "Genre is required"),

  description: z
    .string()
    .min(50, "Description must be at least 50 characters")
    .max(2000, "Description must be under 2000 characters.")
    .refine((val) => val.trim() !== "", {
      message: "Description cannot be blank",
    }),
});
