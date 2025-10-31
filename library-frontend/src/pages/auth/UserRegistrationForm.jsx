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
import { UIStatus } from "@/constants/UIStatus";
import { useAuth } from "@/contexts/AuthProvider";
import { useUI } from "@/contexts/UIContext";
import { RegisterSchema } from "@/schemas/RegisterSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router";

export const UserRegisterForm = () => {
  const form = useForm({
    resolver: zodResolver(RegisterSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      name: "",
      password: "",
      repeatPassword: "",
    },
  });

  // useClearBackendErrors({
  //     fields: ["email"], form,
  //     clearErrorCallback: () => {
  //         setErrorStatus(null)
  //         setError(null)
  //     }
  // })

  const [errorStatus, setErrorStatus] = useState(null);
  const [error, setError] = useState(null);
  const { Loading, Success, Error } = UIStatus;
  const { setStatus } = useUI();
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegFormSubmit = async (data) => {
    try {
      setStatus(Loading);
      const response = await register(data);

      console.log(response);

      const { message, success } = response.data;

      if (message && success) {
        toast.success(message);
        setStatus(Success);
        form.reset();
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError("Unknown error");
      }
    } catch (error) {
      console.log(error?.response);
      const errorMessage =
        error?.response?.data?.message ?? error?.message ?? "Unknown error";
      const errorStatus = error?.response?.status;
      setError(errorMessage);
      setErrorStatus(errorStatus);
      setStatus(Error);
    }
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center bg-gradient-to-r from-[#dfe9f3] to-white">
      <h1 className="mb-5 text-xl font-semibold text-sky-950">Register</h1>
      <FormProvider {...form}>
        <Form
          onSubmit={form.handleSubmit(handleRegFormSubmit)}
          className="flex w-80 flex-col gap-2 rounded-lg bg-gradient-to-br from-gray-300 via-white to-gray-200 p-5 text-sky-950 shadow-lg md:w-100"
        >
          <FormField
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Email" {...field} />
                </FormControl>
                <FormMessage className="text-red-500">
                  {error && errorStatus == 400
                    ? error
                    : form.formState.errors.email?.message}
                </FormMessage>
              </FormItem>
            )}
          />
          <FormField
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Name" {...field} />
                </FormControl>
                <FormMessage className="text-red-500">
                  {error && errorStatus == 400
                    ? error
                    : form.formState.errors.email?.message}
                </FormMessage>
              </FormItem>
            )}
          />
          <FormField
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input placeholder="Password" {...field} type="password" />
                </FormControl>
                <FormMessage className="text-red-500">
                  {form.formState.errors.password?.message}
                </FormMessage>
              </FormItem>
            )}
          />
          <FormField
            name="repeatPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Repeat Password</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Repeat Password"
                    {...field}
                    type="password"
                  />
                </FormControl>
                <FormMessage className="text-red-500">
                  {form.formState.errors.repeatPassword?.message}
                </FormMessage>
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="bg-gray-200 hover:bg-blue-200"
          >
            {form.formState.isSubmitting ? "Submiting" : "Submit"}
          </Button>
        </Form>
      </FormProvider>
      <NavLink to="/login">
        <p className="text-md hover:underline">Already have account? Login </p>
      </NavLink>
    </div>
  );
};
