"use client";

import { useState } from "react";
import { ReduxProvider } from "@/app/Providers";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from "lucide-react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { login } from "@/store/authSlice";

function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (error) setError("");
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!formData.email || !formData.password) {
        setError("Please fill in all fields.");
        return;
      }
      if (!/\S+@\S+\.\S+/.test(formData.email)) {
        setError("Please enter a valid email address.");
        return;
      }

      const response = await axios.post("/api/users/login", formData);
      if (response.data.success) {
        dispatch(login(response.data.user));
        router.push("/");
      }
    } catch (requestError: unknown) {
      const message =
        axios.isAxiosError(requestError) && requestError.response?.data?.message
          ? String(requestError.response.data.message)
          : "Login failed. Please check your credentials and try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="py-14">
      <Link href="/" className="arrow-link text-sm text-muted hover:text-accent">
        <ArrowLeft size={15} aria-hidden="true" /> Home
      </Link>

      <div className="mt-10 max-w-md">
        <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-2 text-sm text-muted">For managing notes on the site.</p>

        {error && (
          <p
            role="alert"
            className="mt-6 rounded-md border border-border px-3 py-2 text-sm text-muted"
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="meta flex items-center gap-2">
              <Mail size={13} aria-hidden="true" /> Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              disabled={loading}
              className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none transition-colors duration-150 placeholder:text-muted focus:border-accent"
            />
          </div>

          <div>
            <label htmlFor="password" className="meta flex items-center gap-2">
              <Lock size={13} aria-hidden="true" /> Password
            </label>
            <div className="relative mt-2">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full rounded-md border border-border bg-background px-3 py-2 pr-10 text-sm outline-none transition-colors duration-150 focus:border-accent"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-foreground"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !formData.email || !formData.password}
            className="rounded-md border border-accent bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <ReduxProvider>
      <LoginForm />
    </ReduxProvider>
  );
}
