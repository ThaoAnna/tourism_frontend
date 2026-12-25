import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import FormError from "../components/ui/FormError";
import FormField from "../components/ui/FormField";
import { useLogin } from "../features/auth/api";
import AuthLayout, { authLinkClass } from "../features/auth/AuthLayout";
import { loginSchema, type LoginValues } from "../features/auth/schema";
import { getErrorMessage } from "../lib/api";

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
      title="Sign in"
      subtitle="Welcome back. Enter your credentials to continue."
      tagline="Pick up where your last journey ended."
      footer={
        <p>
          Don&apos;t have an account?{" "}
          <Link to="/register" className={authLinkClass}>
            Sign up
          </Link>
        </p>
      }
    >
      <form className="space-y-4" noValidate onSubmit={handleSubmit(onSubmit)}>
        <FormField
          {...register("email")}
          type="email"
          label="Email"
          error={errors.email?.message}
          autoComplete="email"
          placeholder="you@example.com"
        />
        <FormField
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

        <button
          type="submit"
          disabled={isPending}
          className="btn-primary mt-2 w-full !min-h-12 !text-base disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AuthLayout>
  );
}
