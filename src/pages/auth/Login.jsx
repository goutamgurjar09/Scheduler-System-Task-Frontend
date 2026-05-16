import { useForm } from "react-hook-form";

import { Link } from "react-router-dom";

import Input from "../../components/common/Input";
import { loginSchema } from "../../validations/auth.validation";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../../components/common/Button";

import { useLogin } from "../../hooks/useAuth";

const Login = () => {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
        mode: "onChange",
        defaultValues: {
            email: "",
            password: "",
        },

    });

    const { mutate, isPending } =
        useLogin();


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

                {/* Heading */}
                <div className="text-center mb-8">

                    <h1
                        className="
              text-3xl
              sm:text-4xl
              font-bold
              text-gray-900
            "
                    >
                        Welcome Back
                    </h1>

                    <p
                        className="
              text-gray-500
              mt-2
              text-sm
            "
                    >
                        Login to manage your
                        availability and bookings.
                    </p>

                </div>


                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                >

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


                    {/* Submit Button */}
                    <Button
                        type="submit"
                        disabled={isPending}
                        className="mt-2"
                    >
                        {isPending
                            ? "Logging in..."
                            : "Login"}
                    </Button>

                </form>


                {/* Footer */}
                <div
                    className="
            mt-6
            text-center
            text-sm
            text-gray-600
          "
                >

                    Don&apos;t have an account?{" "}

                    <Link
                        to="/register"
                        className="
              text-black
              font-semibold
              hover:underline
            "
                    >
                        Register
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default Login;