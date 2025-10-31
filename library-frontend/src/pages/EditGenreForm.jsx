import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { genreSchema } from "@/schemas/GenreSchema";
import { api } from "@/utils/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";

export const EditGenreForm = () => {
    const {genreId} = useParams();
    const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(genreSchema),
    mode: "onChange",
    defaultValues: {
      genreName: "",
    },
  });

  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    api.get(`/admin/genres/${genreId}`).then((res) => {
        const genre = res.data?.data;
        if (genre) {
            form.reset({
                genreName: genre.genreName,
             });
      }
    });
  }, [genreId, form]);


  const handleSubmitGenre = async (data) => {
  try {
    const response = await api.put(`/admin/genres/${genreId}`, data);

    const { message, success } = response.data;
    if (success) {
      toast.success(message);
      form.reset();
      navigate("/admin/genres"); 
    } else {
      setErrorMessage("Unknown error");
    }
  } catch (error) {
    const errorMessage =
      error?.response?.data?.message ?? error?.message ?? "Unknown error";
    setErrorMessage(errorMessage);
  }
};

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-r from-white via-blue-50 to-white">
      <h1 className="mb-5 text-xl font-semibold text-sky-950">Create Genre</h1>
      <FormProvider {...form}>
        <Form
          onSubmit={form.handleSubmit(handleSubmitGenre)}
          className="flex w-96 flex-col gap-4 rounded-lg bg-white p-6 shadow-xl"
        >
          <FormField
            name="genreName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Genre Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Horror" {...field} />
                </FormControl>
                <FormMessage>{errorMessage}</FormMessage>
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="bg-blue-500 text-white hover:bg-blue-600"
          >
            {form.formState.isSubmitting ? "Updating..." : "Update Genre"}
          </Button>
        </Form>
      </FormProvider>
      {errorMessage && <p className="mt-4 text-red-600">{errorMessage}</p>}
    </div>
  );
};
