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

interface LoginFormInputs {
  email: string;
  password: string;
}

// Prevent open-redirect attacks via ?redirect=https://evil.com
function getSafeRedirect(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/";
  }
  return raw;
}

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = getSafeRedirect(searchParams.get("redirect"));

  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>();

  const isBusy = isSubmitting || isGoogleLoading;

  const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
    clearErrors("root");

    try {
      const { error: authError } = await authClient.signIn.email({
        email: data.email.trim(),
        password: data.password,
      });

      if (authError) {
        setError("root", {
          message: authError.message || "Invalid email or password.",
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

  const handleGoogleLogin = async () => {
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
          message: authError.message || "Google sign-in failed. Please try again.",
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
    <div className="w-full">
      {/* Google OAuth */}
      <Button
        fullWidth
        type="button"
        isDisabled={isBusy}
        onPress={handleGoogleLogin}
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

      {/* Email & Password Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex w-full flex-col gap-4"
      >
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

        {/* Password */}
        <TextField fullWidth isInvalid={!!errors.password} isDisabled={isBusy}>
          <Label className="text-xs font-semibold text-foreground">
            Password <span className="text-primary">*</span>
          </Label>
          <div className="relative flex w-full items-center">
            <Input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full border-border bg-background pr-10 text-foreground placeholder:text-muted/60 focus:border-primary"
              {...register("password", {
                required: "Password is required.",
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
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

        {/* Server / Auth Root Error */}
        {errors.root && (
          <p
            role="alert"
            className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-center text-xs text-primary"
          >
            {errors.root.message}
          </p>
        )}

        {/* Forgot Password */}
        <div className="flex w-full justify-end">
          <Link
            href="/auth/reset-password"
            className="text-xs text-muted transition-colors hover:text-foreground"
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit */}
        <Button
          fullWidth
          type="submit"
          isDisabled={isBusy}
          className="mt-2 h-12 rounded-xl bg-primary text-sm font-semibold text-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-[0_0_24px_rgba(230,57,70,0.45)]"
        >
          {isSubmitting ? "Signing In..." : "Sign In"}
        </Button>
      </form>

      {/* Sign Up Link */}
      <div className="mt-6 border-t border-border pt-5 text-center">
        <p className="text-xs text-muted">
          Don&apos;t have an account?{" "}
          <Link
            href={
              redirectTo !== "/"
                ? `/auth/register?redirect=${encodeURIComponent(redirectTo)}`
                : "/auth/register"
            }
            className="ml-1 font-semibold text-accent transition-colors hover:text-accent/80 hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}