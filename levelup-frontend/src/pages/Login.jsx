import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const API = "https://levelup-backend-a659.onrender.com";

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${API}/api/auth/login`, form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError("We couldn't sign you in. Check your details and try again.");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-5 py-5 lg:px-8 lg:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-40px)] max-w-[1180px] overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#101218] shadow-2xl shadow-black/30 lg:min-h-[calc(100vh-64px)]">
        <section className="relative hidden w-[52%] flex-col justify-between overflow-hidden p-12 lg:flex">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(139,124,246,.28),transparent_18rem),linear-gradient(145deg,#171927_0%,#0d0f16_70%)]" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-violet-300/10" />
          <div className="absolute bottom-12 right-12 h-44 w-44 rounded-full border border-violet-300/10" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500 text-lg font-bold shadow-lg shadow-violet-500/20">L</div>
            <span className="font-[Manrope] text-lg font-bold tracking-tight">LevelUp</span>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-violet-300">Build better days</p>
            <h1 className="font-[Manrope] text-5xl font-bold leading-[1.08] tracking-[-0.04em]">
              Small habits.<br />Real progress.
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-[#9da1af]">
              Turn consistency into momentum and make every day count.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-sm text-[#858996]">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
            Your journey is ready
          </div>
        </section>

        <section className="flex w-full items-center justify-center px-6 py-10 sm:px-12 lg:w-[48%]">
          <div className="w-full max-w-[390px]">
            <div className="mb-10 flex items-center gap-3 lg:hidden">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500 text-lg font-bold">L</div>
              <span className="font-[Manrope] text-lg font-bold">LevelUp</span>
            </div>

            <p className="mb-2 text-sm font-semibold text-violet-300">Welcome back</p>
            <h2 className="font-[Manrope] text-3xl font-bold tracking-tight sm:text-4xl">Sign in to continue</h2>
            <p className="mt-3 text-sm text-[#8d919f]">Pick up right where you left off.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#c7c9d1]">Email address</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="h-[52px] w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 text-sm text-white placeholder:text-[#626671] transition hover:border-white/[0.14] focus:border-violet-400/70 focus:bg-white/[0.06] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#c7c9d1]">Password</span>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="h-[52px] w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 text-sm text-white placeholder:text-[#626671] transition hover:border-white/[0.14] focus:border-violet-400/70 focus:bg-white/[0.06] focus:outline-none"
                />
              </label>

              {error && (
                <p className="rounded-lg border border-rose-400/15 bg-rose-400/[0.07] px-3 py-2.5 text-sm text-rose-300">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 h-[52px] w-full rounded-xl bg-violet-500 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-[#858996]">
              New to LevelUp?{" "}
              <Link to="/register" className="font-semibold text-violet-300 transition hover:text-violet-200">
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
