import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import FormError from "../components/ui/FormError";
import FormField from "../components/ui/FormField";
import { useRegister } from "../features/auth/api";
import AuthLayout, { authLinkClass } from "../features/auth/AuthLayout";
import { registerSchema, type RegisterValues } from "../features/auth/schema";
import { getErrorMessage } from "../lib/api";

export default function RegisterForm() {
  const navigate = useNavigate();
  const { mutate, error, isPending } = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", phone: "", email: "", password: "" },
  });

  const onSubmit = (values: RegisterValues) =>
    mutate(values, { onSuccess: () => navigate("/") });

  return (
    <AuthLayout
      title="Create account"
      subtitle="Get started with your Wanderluster account."
      tagline="Your next route starts here."
      footer={
        <p>
          Already have an account?{" "}
          <Link to="/login" className={authLinkClass}>
            Sign in
          </Link>
        </p>
      }
    >
      <form className="space-y-4" noValidate onSubmit={handleSubmit(onSubmit)}>
        <FormField
          {...register("name")}
          type="text"
          label="Name"
          error={errors.name?.message}
          autoComplete="name"
          placeholder="Your full name"
        />
        <FormField
          {...register("phone")}
          type="tel"
          label="Phone number"
          error={errors.phone?.message}
          autoComplete="tel"
          placeholder="+1 234 567 8900"
        />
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
          autoComplete="new-password"
          placeholder="At least 8 characters"
        />

        <FormError
          message={error ? getErrorMessage(error, "We could not create your account. Please try again.") : undefined}
        />

        <button
          type="submit"
          disabled={isPending}
          className="btn-primary mt-2 w-full !min-h-12 !text-base disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
}
