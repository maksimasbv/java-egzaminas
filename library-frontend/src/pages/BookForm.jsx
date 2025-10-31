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

export const BookForm = () => {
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

  const [errorMessage, setErrorMessage] = useState(null);

  const handleSubmitBook = async (data) => {
    console.log("handleSubmitBook called with:", data);
    try {
      // konvertuojam genreId į skaičių
      const payload = {
        ...data,
        genreId: data.genreId ? Number(data.genreId) : null,
      };
      const response = await api.post("/admin/books", payload);
      console.log(payload);

      const { data2, message, success } = response.data;
      if (success) {
        toast.success(message);
        form.reset();
      } else {
        setErrorMessage("Uknown error");
      }
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ?? error?.message ?? "Unknown error";
      setErrorMessage(errorMessage);
    }
  };

  //traukiam zanrus
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    api
      .get("/admin/genres")
      .then((res) => {
        console.log("Žanrų API atsakymas:", res.data);
        setGenres(res.data?.data?.genreResponseDTOList || []);
      })
      .catch((err) => {
        console.error("Nepavyko gauti žanrų:", err);
        setGenres([]);
      });
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-r from-white via-blue-50 to-white">
      <h1 className="mb-5 text-xl font-semibold text-sky-950">Create Book</h1>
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
          {/* <FormField
            name="genre"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Genre</FormLabel>
                <FormControl>
                  <Input placeholder="Genre" {...field} />
                </FormControl>
                <FormMessage>
                  {errorMessage}
                </FormMessage>
              </FormItem>
            )}
          /> */}
          <FormField
            name="genreId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Genre</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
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
            {form.formState.isSubmitting ? "Submitting..." : "Create Book"}
          </Button>
        </Form>
      </FormProvider>
      {errorMessage && <p className="mt-4 text-red-600">{errorMessage}</p>}
    </div>
  );
};
