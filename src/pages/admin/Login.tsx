import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Loader2, LockKeyhole } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SmartImage } from "@/components/ui/SmartImage";
import { useAuth } from "@/context/AuthContext";
import { Seo } from "@/lib/seo";

export function AdminLogin() {
  const { user, signIn, loading, mode, demoEmail, demoPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loading && user) {
    return <Navigate to="/admin" replace />;
  }

  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname ?? "/admin";

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await signIn(email, password);
      navigate(from, { replace: true });
    } catch (signInError) {
      setError(
        signInError instanceof Error
          ? signInError.message
          : "Could not sign in. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Admin sign in"
        description="Secure sign in for the Mercury Apparels admin dashboard."
        noIndex
      />
      <div className="grid min-h-screen bg-[#f6f4ef] lg:grid-cols-2">
        <div className="relative hidden overflow-hidden bg-ink-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <SmartImage
            src="/images/denim-texture.jpg"
            alt="Indigo denim texture"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/85 to-indigo-night/60" />
          <div className="absolute inset-0 grain opacity-30" />

          <div className="relative">
            <Logo light />
          </div>

          <div className="relative max-w-md">
            <p className="eyebrow text-white/40">Mercury control room</p>
            <h1 className="mt-6 font-display text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.03em]">
              Manage the
              <span className="font-serif font-normal normal-case italic text-copper-300">
                {" "}
                denim.
              </span>
            </h1>
            <p className="mt-5 text-sm leading-7 text-white/45">
              Publish products, manage enquiries and edit the website content
              from one place.
            </p>
          </div>

          <div className="relative flex items-center justify-between border-t border-white/10 pt-6 text-[9px] uppercase tracking-[0.18em] text-white/30">
            <span>Denim. Crafted. Redefined.</span>
            <Link to="/" className="transition hover:text-white">
              View website
            </Link>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between p-5 sm:p-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.18em] text-ink-950/50 transition hover:text-ink-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to website
            </Link>
            <span className="border border-ink-950/10 px-2.5 py-1 text-[8px] uppercase tracking-[0.16em] text-ink-950/40">
              {mode === "supabase" ? "Supabase" : "Demo mode"}
            </span>
          </div>

          <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8">
            <div className="w-full max-w-sm">
              <div className="mb-8 flex h-12 w-12 items-center justify-center border border-ink-950/15">
                <LockKeyhole className="h-5 w-5 text-ink-950/50" strokeWidth={1.3} />
              </div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-ink-950/40">
                Admin dashboard
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-[-0.02em]">
                Sign in
              </h2>
              <p className="mt-2 text-xs leading-5 text-ink-950/45">
                Use your admin credentials to manage the website.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div>
                  <label htmlFor="admin-email" className="field-label">
                    Email address
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="field-input"
                    placeholder="admin@mercuryapparels.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="admin-password" className="field-label">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="field-input pr-12"
                      placeholder="Your password"
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-950/35 transition hover:text-ink-950"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="border border-red-200 bg-red-50 px-3 py-2.5 text-xs leading-5 text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-dark w-full disabled:cursor-wait disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Signing in
                    </>
                  ) : (
                    "Sign in"
                  )}
                </button>
              </form>

              {mode === "demo" && (
                <div className="mt-7 border border-dashed border-ink-950/20 bg-white p-4">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-ink-950/35">
                    Demo credentials
                  </p>
                  <p className="mt-2 text-[11px] leading-5 text-ink-950/55">
                    Email: <strong>{demoEmail}</strong>
                    <br />
                    Password: <strong>{demoPassword}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail(demoEmail);
                      setPassword(demoPassword);
                    }}
                    className="mt-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-denim-700 underline underline-offset-4"
                  >
                    Fill demo details
                  </button>
                  <p className="mt-3 text-[9px] leading-4 text-ink-950/35">
                    Demo mode stores all changes in this browser. Connect
                    Supabase for a live, secure admin.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
