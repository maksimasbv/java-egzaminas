import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { bookSchema } from "@/schemas/BookSchema";
import { api } from "@/utils/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";

export const EditBookForm = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(bookSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      coverUrl: "",
      author: "",
      isbn: "",
      publishedYear: "",
      genreId: "",
      description: "",
    },
  });

  const [genres, setGenres] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null);

  // užkraunam knygos duomenis
  useEffect(() => {
    api.get(`/books/${bookId}`).then((res) => {
      const book = res.data?.data;
      if (book) {
        form.reset({
          title: book.title,
          coverUrl: book.coverUrl,
          author: book.author,
          isbn: book.isbn,
          publishedYear: book.publishedYear,
          genreId: String(book.genreId),
          description: book.description,
        });
      }
    });

    api.get("/admin/genres").then((res) => {
      setGenres(res.data?.data?.genreResponseDTOList || []);
    });
  }, [bookId, form]);

  const handleSubmitBook = async (data) => {
    try {
      const payload = {
        ...data,
        genreId: data.genreId ? Number(data.genreId) : null,
      };
      const response = await api.put(`/admin/books/${bookId}`, payload);
      const { message, success } = response.data;
      if (success) {
        toast.success(message || "Book updated successfully");
        navigate("/books"); // pvz. grįžtam į knygų sąrašą
      } else {
        setErrorMessage("Unknown error");
      }
    } catch (error) {
      const msg =
        error?.response?.data?.message ?? error?.message ?? "Unknown error";
      setErrorMessage(msg);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-r from-white via-blue-50 to-white">
      <h1 className="mb-5 text-xl font-semibold text-sky-950">Edit Book</h1>
      <FormProvider {...form}>
        <Form
          onSubmit={form.handleSubmit(handleSubmitBook)}
          className="flex w-96 flex-col gap-4 rounded-lg bg-white p-6 shadow-xl"
        >
          <FormField
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Book Title</FormLabel>
                <FormControl>
                  <Input placeholder="Book Title" {...field} />
                </FormControl>
                <FormMessage>{errorMessage}</FormMessage>
              </FormItem>
            )}
          />
          <FormField
            name="coverUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cover URL</FormLabel>
                <FormControl>
                  <Input
                    placeholder="https://example.com/cover.jpg"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            name="author"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Author</FormLabel>
                <FormControl>
                  <Input placeholder="Author name" {...field} />
                </FormControl>
                <FormMessage>{errorMessage}</FormMessage>
              </FormItem>
            )}
          />
          <FormField
            name="isbn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>ISBN</FormLabel>
                <FormControl>
                  <Input placeholder="ISBN" {...field} />
                </FormControl>
                <FormMessage>{errorMessage}</FormMessage>
              </FormItem>
            )}
          />
          <FormField
            name="publishedYear"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Year</FormLabel>
                <FormControl>
                  <Input type="number" step="1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            name="genreId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Genre</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pasirink žanrą" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {genres.map((g) => (
                      <SelectItem key={g.genreId} value={String(g.genreId)}>
                        {g.genreName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder="Description"
                    className="w-full rounded border p-2"
                    rows={4}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="bg-blue-500 text-white hover:bg-blue-600"
          >
            {form.formState.isSubmitting ? "Updating..." : "Update Book"}
          </Button>
        </Form>
      </FormProvider>
      {errorMessage && <p className="mt-4 text-red-600">{errorMessage}</p>}
    </div>
  );
};
