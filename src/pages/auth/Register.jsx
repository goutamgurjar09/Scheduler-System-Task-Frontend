import { zodResolver } from "@hookform/resolvers/zod";

import { useForm } from "react-hook-form";

import { Link } from "react-router-dom";

import Input from "../../components/common/Input";

import Button from "../../components/common/Button";

import { useRegister } from "../../hooks/useAuth";

import {
  registerSchema,
} from "../../validations/auth.validation";

const Register = () => {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({

    resolver: zodResolver(
      registerSchema
    ),

    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const { mutate, isPending } =
    useRegister();


  const onSubmit = (formData) => {
    mutate(formData);
  };

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-slate-100
        to-slate-200
        flex
        items-center
        justify-center
        px-4
        py-10
      "
    >

      <div
        className="
          w-full
          max-w-md
          bg-white
          rounded-3xl
          shadow-xl
          p-8
          sm:p-10
        "
      >

        <div className="text-center mb-8">

          <h1
            className="
              text-3xl
              sm:text-4xl
              font-bold
              text-gray-900
            "
          >
            Create Account
          </h1>

          <p
            className="
              text-gray-500
              mt-2
              text-sm
            "
          >
            Start managing your scheduling system easily.
          </p>

        </div>


        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <Input
            label="Full Name"
            name="name"
            placeholder="Enter your full name"
            register={register}
            error={errors.name}
          />

          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email"
            register={register}
            error={errors.email}
          />

          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="Enter your password"
            register={register}
            error={errors.password}
          />

          <Button
            type="submit"
            disabled={isPending}
            className="mt-2"
          >
            {isPending
              ? "Creating Account..."
              : "Register"}
          </Button>

        </form>


        <div
          className="
            mt-6
            text-center
            text-sm
            text-gray-600
          "
        >

          Already have an account?{" "}

          <Link
            to="/login"
            className="
              text-black
              font-semibold
              hover:underline
            "
          >
            Login
          </Link>

        </div>

      </div>

    </div>
  );
};

export default Register;