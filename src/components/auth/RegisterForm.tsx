"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, type SubmitHandler } from "react-hook-form";
import {
  Button,
  FieldError,
  Input,
  Label,
  Separator,
  TextField,
} from "@heroui/react";
import { FcGoogle } from "react-icons/fc";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";

interface RegisterFormInputs {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

// Prevent open-redirect attacks via ?redirect=https://evil.com
function getSafeRedirect(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/";
  }
  return raw;
}

export default function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = getSafeRedirect(searchParams.get("redirect"));

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormInputs>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const isBusy = isSubmitting || isGoogleLoading;

  const onSubmit: SubmitHandler<RegisterFormInputs> = async (data) => {
    clearErrors("root");

    const trimmedPhone = data.phone.trim();

    try {
      const { error: authError } = await authClient.signUp.email({
        name: data.name.trim(),
        email: data.email.trim(),
        password: data.password,
        callbackURL: redirectTo,
        ...(trimmedPhone ? { phone: trimmedPhone } : {}),
      });

      if (authError) {
        setError("root", {
          message:
            authError.message || "Could not create account. Please try again.",
        });
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch {
      setError("root", {
        message: "Network error. Please try again later.",
      });
    }
  };

  const handleGoogleSignUp = async () => {
    if (isBusy) return;
    clearErrors("root");
    setIsGoogleLoading(true);

    try {
      const { error: authError } = await authClient.signIn.social({
        provider: "google",
        callbackURL: redirectTo,
      });

      if (authError) {
        setError("root", {
          message:
            authError.message || "Google sign-up failed. Please try again.",
        });
        setIsGoogleLoading(false);
      }
    } catch {
      setError("root", {
        message: "Could not connect to Google. Please try again.",
      });
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="w-full dark:">
      {/* Google OAuth */}
      <Button
        fullWidth
        type="button"
        isDisabled={isBusy}
        onPress={handleGoogleSignUp}
        className="flex h-12 items-center justify-center gap-2.5 rounded-xl border border-border bg-background text-sm font-medium text-foreground transition-colors hover:border-accent/60 hover:bg-background/80"
      >
        <FcGoogle className="text-xl" aria-hidden="true" />
        {isGoogleLoading ? "Redirecting to Google..." : "Continue with Google"}
      </Button>

      {/* Divider */}
      <div className="my-6 flex items-center gap-4">
        <Separator className="flex-1 bg-border" />
        <span className="shrink-0 text-xs font-medium tracking-wider text-muted uppercase">
          or
        </span>
        <Separator className="flex-1 bg-border" />
      </div>

      {/* Registration Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex w-full flex-col gap-4"
      >
        {/* Full Name */}
        <TextField fullWidth isInvalid={!!errors.name} isDisabled={isBusy}>
          <Label className="text-xs font-semibold text-foreground">
            Full Name <span className="text-primary">*</span>
          </Label>
          <Input
            type="text"
            autoComplete="name"
            placeholder="Tony Stark"
            className="border-border bg-background text-foreground placeholder:text-muted/60 focus:border-primary"
            {...register("name", {
              required: "Full name is required.",
              validate: (value) => {
                const trimmed = value.trim();
                if (trimmed.length < 2) {
                  return "Name must be at least 2 characters.";
                }
                if (trimmed.length > 80) {
                  return "Name must be 80 characters or fewer.";
                }
                return true;
              },
            })}
          />
          {errors.name && (
            <FieldError className="mt-1 text-xs text-primary">
              {errors.name.message}
            </FieldError>
          )}
        </TextField>

        {/* Email */}
        <TextField fullWidth isInvalid={!!errors.email} isDisabled={isBusy}>
          <Label className="text-xs font-semibold text-foreground">
            Email <span className="text-primary">*</span>
          </Label>
          <Input
            type="email"
            autoComplete="email"
            placeholder="tony@starkindustries.com"
            className="border-border bg-background text-foreground placeholder:text-muted/60 focus:border-primary"
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address.",
              },
            })}
          />
          {errors.email && (
            <FieldError className="mt-1 text-xs text-primary">
              {errors.email.message}
            </FieldError>
          )}
        </TextField>

        {/* Phone (Optional) */}
        <TextField fullWidth isInvalid={!!errors.phone} isDisabled={isBusy}>
          <Label className="text-xs font-semibold text-foreground">
            Phone Number{" "}
            <span className="font-normal text-muted">(Optional)</span>
          </Label>
          <Input
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 234-5678"
            className="border-border bg-background text-foreground placeholder:text-muted/60 focus:border-primary"
            {...register("phone", {
              validate: (value) => {
                const trimmed = value.trim();
                if (!trimmed) return true;
                return (
                  /^\+?[\d\s\-()]{7,20}$/.test(trimmed) ||
                  "Please enter a valid phone number."
                );
              },
            })}
          />
          {errors.phone && (
            <FieldError className="mt-1 text-xs text-primary">
              {errors.phone.message}
            </FieldError>
          )}
        </TextField>

        {/* Password */}
        <TextField fullWidth isInvalid={!!errors.password} isDisabled={isBusy}>
          <Label className="text-xs font-semibold text-foreground">
            Password <span className="text-primary">*</span>
          </Label>
          <div className="relative flex w-full items-center">
            <Input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
              className="w-full border-border bg-background pr-10 text-foreground placeholder:text-muted/60 focus:border-primary"
              {...register("password", {
                required: "Password is required.",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters.",
                },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 rounded-sm text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {showPassword ? (
                <FiEyeOff className="text-lg" aria-hidden="true" />
              ) : (
                <FiEye className="text-lg" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.password && (
            <FieldError className="mt-1 text-xs text-primary">
              {errors.password.message}
            </FieldError>
          )}
        </TextField>

        {/* Confirm Password */}
        <TextField
          fullWidth
          isInvalid={!!errors.confirmPassword}
          isDisabled={isBusy}
        >
          <Label className="text-xs font-semibold text-foreground">
            Confirm Password <span className="text-primary">*</span>
          </Label>
          <div className="relative flex w-full items-center">
            <Input
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              className="w-full border-border bg-background pr-10 text-foreground placeholder:text-muted/60 focus:border-primary"
              {...register("confirmPassword", {
                required: "Please confirm your password.",
                validate: (value) =>
                  value === getValues("password") || "Passwords do not match.",
              })}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              className="absolute right-3 rounded-sm text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {showConfirmPassword ? (
                <FiEyeOff className="text-lg" aria-hidden="true" />
              ) : (
                <FiEye className="text-lg" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <FieldError className="mt-1 text-xs text-primary">
              {errors.confirmPassword.message}
            </FieldError>
          )}
        </TextField>

        {/* Server / Auth Root Error */}
        {errors.root && (
          <p
            role="alert"
            className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-center text-xs text-primary"
          >
            {errors.root.message}
          </p>
        )}

        {/* Submit */}
        <Button
          fullWidth
          type="submit"
          isDisabled={isBusy}
          className="mt-2 h-12 rounded-xl bg-primary text-sm font-semibold text-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-[0_0_24px_rgba(230,57,70,0.45)]"
        >
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </Button>
      </form>

      {/* Sign In Link */}
      <div className="mt-6 border-t border-border pt-5 text-center">
        <p className="text-xs text-muted">
          Already have an account?{" "}
          <Link
            href={
              redirectTo !== "/"
                ? `/auth/login?redirect=${encodeURIComponent(redirectTo)}`
                : "/auth/login"
            }
            className="ml-1 font-semibold text-accent transition-colors hover:text-accent/80 hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
