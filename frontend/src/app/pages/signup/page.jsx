import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PasswordStrengthMeter from "@/components/ui/PasswordStrengthMeter";
import { Bot, Eye, EyeOff, HeartHandshake, PenLine, ShieldCheck } from "lucide-react";
import CustomAlert from "@/components/ui/CustomAlert";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [alertInfo, setAlertInfo] = useState({ message: "", type: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/pages/Dashboard");
      } else {
        setAlertInfo({ message: data.error || "Signup failed", type: "error" });
      }
    } catch (error) {
      console.log(error);
      setAlertInfo({ message: "An error occurred during signup. Please try again.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#6f9f98_0%,#86b7ad_40%,#b89f7b_75%,#9f7f95_100%)] px-4 py-8 text-slate-900">
      <CustomAlert
        message={alertInfo.message}
        type={alertInfo.type}
        onClose={() => setAlertInfo({ message: "", type: "" })}
      />

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[2rem] border border-white/[0.35] bg-white/[0.25] shadow-2xl shadow-slate-950/[0.15] backdrop-blur-2xl lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-slate-950/[0.35]" />
          <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-teal-300/[0.25] blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-rose-300/20 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-12 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/20 bg-white/15">
                <img src="/emora-chatbot-logo.svg" alt="" className="h-8 w-8 object-contain" />
              </div>
              <div>
                <h1 className="text-3xl font-black tracking-[0.16em]">EMORA</h1>
                <p className="text-xs font-bold uppercase tracking-[0.45em] text-white/[0.7]">AI</p>
              </div>
            </div>

            <h2 className="max-w-xl text-5xl font-black leading-tight">
              Build a wellness space that remembers your progress.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/[0.78]">
              Create your account to access journaling, AI wellness companions, assessments, music, and personal growth tracking.
            </p>
          </div>

          <div className="relative z-10 grid gap-4">
            <div className="rounded-3xl border border-white/[0.15] bg-white/[0.12] p-5 backdrop-blur-xl">
              <p className="text-lg font-semibold">Start small. Reflect honestly. Grow gently.</p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-2xl bg-white/[0.12] p-4">
                <Bot className="mb-3 h-5 w-5 text-teal-200" />
                AI support
              </div>
              <div className="rounded-2xl bg-white/[0.12] p-4">
                <PenLine className="mb-3 h-5 w-5 text-amber-200" />
                Journal
              </div>
              <div className="rounded-2xl bg-white/[0.12] p-4">
                <ShieldCheck className="mb-3 h-5 w-5 text-rose-200" />
                Private
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md rounded-[1.75rem] border border-white/[0.6] bg-white/[0.88] p-8 shadow-xl shadow-slate-900/10 backdrop-blur-xl">
            <div className="mb-6 rounded-2xl border border-teal-100 bg-teal-50 p-4 text-sm leading-6 text-teal-900">
              After signup, complete the About You section so Seren and Nova can personalize support better.
            </div>

            <form onSubmit={handleSignup}>
              <div className="mb-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-800">
                  <HeartHandshake className="h-4 w-4" />
                  Create your space
                </div>
                <h2 className="text-3xl font-black text-slate-900">Create Account</h2>
                <p className="mt-2 text-sm text-slate-600">Join EMORA AI and begin your wellness dashboard.</p>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100 placeholder:text-slate-400"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100 placeholder:text-slate-400"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 pr-12 text-slate-800 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100 placeholder:text-slate-400"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-4 text-slate-400 transition hover:text-slate-700"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>

                <PasswordStrengthMeter password={form.password} />
              </div>

              <button
                type="submit"
                className="mt-6 w-full cursor-pointer rounded-2xl bg-teal-700 py-3 font-bold text-white shadow-lg shadow-teal-900/20 transition-all duration-200 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={loading}
              >
                {loading ? "Signing up..." : "Sign Up"}
              </button>

              <p className="mt-5 text-center text-sm text-slate-600">
                Already a user?{" "}
                <span
                  className="cursor-pointer font-bold text-rose-700 hover:underline"
                  onClick={() => navigate("/pages/login")}
                >
                  Login
                </span>
              </p>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Signup;
