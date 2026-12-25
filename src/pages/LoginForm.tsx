import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import FormError from "../components/ui/FormError";
import FormField from "../components/ui/FormField";
import { useLogin } from "../features/auth/api";
import AuthLayout, {
  authButtonClass,
  authFieldGroupClass,
  authInputClass,
  authLabelClass,
} from "../features/auth/AuthLayout";
import { loginSchema, type LoginValues } from "../features/auth/schema";
import { getErrorMessage } from "../lib/api";

const fieldStyles = {
  className: authInputClass,
  labelClassName: authLabelClass,
  errorClassName: "border-terracotta",
};

export default function LoginForm() {
  const navigate = useNavigate();
  const { mutate, error, isPending } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: LoginValues) =>
    mutate(values, { onSuccess: () => navigate("/") });

  return (
    <AuthLayout
      footer={
        <p>
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-blue-600 hover:text-blue-700 focus:outline-none focus:underline"
          >
            Sign up
          </Link>
        </p>
      }
    >
      <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-gray-200/90 shadow-sm p-6 sm:p-7">
        <header className="mb-5">
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
            Sign in
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Welcome back. Enter your credentials to continue.
          </p>
        </header>

        <form className={authFieldGroupClass} noValidate onSubmit={handleSubmit(onSubmit)}>
          <FormField
            {...fieldStyles}
            {...register("email")}
            type="email"
            label="Email"
            error={errors.email?.message}
            autoComplete="email"
            placeholder="you@example.com"
          />
          <FormField
            {...fieldStyles}
            {...register("password")}
            type="password"
            label="Password"
            error={errors.password?.message}
            autoComplete="current-password"
            placeholder="Enter your password"
          />

          <FormError
            message={error ? getErrorMessage(error, "We could not sign you in. Please try again.") : undefined}
          />

          <button type="submit" disabled={isPending} className={`${authButtonClass} mt-1`}>
            {isPending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </AuthLayout>
  );
}
