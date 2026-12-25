import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import FormError from "../components/ui/FormError";
import FormField from "../components/ui/FormField";
import { useRegister } from "../features/auth/api";
import AuthLayout, {
  authButtonClass,
  authFieldGroupClass,
  authInputClass,
  authLabelClass,
} from "../features/auth/AuthLayout";
import { registerSchema, type RegisterValues } from "../features/auth/schema";
import { getErrorMessage } from "../lib/api";

const fieldStyles = {
  className: authInputClass,
  labelClassName: authLabelClass,
  errorClassName: "border-terracotta",
};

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
      footer={
        <p>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-blue-600 hover:text-blue-700 focus:outline-none focus:underline"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-gray-200/90 shadow-sm p-6 sm:p-7">
        <header className="mb-5">
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
            Create account
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Get started with your Wanderluster account.
          </p>
        </header>

        <form className={authFieldGroupClass} noValidate onSubmit={handleSubmit(onSubmit)}>
          <FormField
            {...fieldStyles}
            {...register("name")}
            type="text"
            label="Name"
            error={errors.name?.message}
            autoComplete="name"
            placeholder="Your full name"
          />
          <FormField
            {...fieldStyles}
            {...register("phone")}
            type="tel"
            label="Phone number"
            error={errors.phone?.message}
            autoComplete="tel"
            placeholder="+1 234 567 8900"
          />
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
            autoComplete="new-password"
            placeholder="At least 8 characters"
          />

          <FormError
            message={error ? getErrorMessage(error, "We could not create your account. Please try again.") : undefined}
          />

          <button type="submit" disabled={isPending} className={`${authButtonClass} mt-1`}>
            {isPending ? "Creating account…" : "Create account"}
          </button>
        </form>
      </div>
    </AuthLayout>
  );
}
