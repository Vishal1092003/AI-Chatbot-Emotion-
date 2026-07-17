import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Landing from "./app/page.jsx";

const Books = lazy(() => import("./app/books/page"));
const ForgotPassword = lazy(() => import("./app/forgot-password/page"));
const AboutUs = lazy(() => import("./app/pages/aboutus/page"));
const AboutYou = lazy(() => import("./app/pages/AboutYou/page"));
const Cards = lazy(() => import("./app/pages/Cards/page"));
const Dashboard = lazy(() => import("./app/pages/Dashboard/page"));
const Elena = lazy(() => import("./app/pages/Elena/page"));
const Jess = lazy(() => import("./app/pages/Jess/page"));
const Journal = lazy(() => import("./app/pages/Journal/page"));
const Login = lazy(() => import("./app/pages/login/page"));
const LoginForgotPassword = lazy(() => import("./app/pages/login/forgot-password"));
const Music = lazy(() => import("./app/pages/Music/page"));
const PastAssessmentDashboard = lazy(() => import("./app/pages/pastAssessmentDashboard/page"));
const SelfAssessmentCard = lazy(() => import("./app/pages/SelfAssessmentCard/page"));
const SelfAssessmentDashboard = lazy(() => import("./app/pages/selfAssessmentDashboard/page"));
const SelfAssessmentPage = lazy(() => import("./app/pages/SelfAssessmentPage/page"));
const Signup = lazy(() => import("./app/pages/signup/page"));

function RouteFallback() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08111f] px-6 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.28),transparent_30%),radial-gradient(circle_at_80%_30%,rgba(251,191,36,0.22),transparent_28%),radial-gradient(circle_at_50%_85%,rgba(244,114,182,0.20),transparent_32%)]" />
      <div className="absolute h-[34rem] w-[34rem] animate-[emora-spin_10s_linear_infinite] rounded-full border border-dashed border-teal-200/30" />
      <div className="absolute h-[24rem] w-[24rem] animate-[emora-spin-reverse_8s_linear_infinite] rounded-full border border-amber-200/25" />

      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <div className="relative mb-8 grid h-28 w-28 place-items-center rounded-[2rem] border border-white/20 bg-white/10 shadow-2xl shadow-teal-950/40 backdrop-blur-xl">
          <div className="absolute inset-0 animate-ping rounded-[2rem] bg-teal-300/15" />
          <img
            src="/emora-chatbot-logo.svg"
            alt="EMORA AI"
            className="relative h-20 w-20 object-contain"
          />
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-teal-100/80">
          Welcome to
        </p>
        <h1 className="relative text-5xl font-black tracking-wide text-transparent sm:text-7xl">
          <span className="animate-[emora-glow_2.8s_ease-in-out_infinite] bg-gradient-to-r from-amber-200 via-teal-200 to-rose-300 bg-clip-text">
            EMORA AI
          </span>
          <span className="absolute inset-x-0 -bottom-3 mx-auto h-1 w-40 animate-[emora-pulse_1.8s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-teal-300 via-amber-200 to-rose-300" />
        </h1>

        <p className="mt-10 text-lg leading-8 text-white/75">
          "A calmer mind begins with one honest moment."
        </p>

        <div className="mt-9 flex items-center gap-3">
          <span className="h-3 w-3 animate-bounce rounded-full bg-teal-300 [animation-delay:-0.25s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-amber-300 [animation-delay:-0.12s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-rose-300" />
        </div>
      </div>

      <style>{`
        @keyframes emora-spin {
          from { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.08); }
          to { transform: rotate(360deg) scale(1); }
        }

        @keyframes emora-spin-reverse {
          from { transform: rotate(360deg) scale(1); }
          50% { transform: rotate(180deg) scale(0.94); }
          to { transform: rotate(0deg) scale(1); }
        }

        @keyframes emora-glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(45, 212, 191, 0.35)); }
          50% { filter: drop-shadow(0 0 26px rgba(251, 191, 36, 0.55)); }
        }

        @keyframes emora-pulse {
          0%, 100% { opacity: 0.45; transform: scaleX(0.75); }
          50% { opacity: 1; transform: scaleX(1.2); }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/books" element={<Books />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/pages/aboutus" element={<AboutUs />} />
        <Route path="/pages/AboutYou" element={<AboutYou />} />
        <Route path="/pages/Cards" element={<Cards />} />
        <Route path="/pages/Dashboard" element={<Dashboard />} />
        <Route path="/pages/Elena" element={<Elena />} />
        <Route path="/pages/Jess" element={<Jess />} />
        <Route path="/pages/Journal" element={<Journal />} />
        <Route path="/pages/login" element={<Login />} />
        <Route path="/pages/login/forgot-password" element={<LoginForgotPassword />} />
        <Route path="/pages/Music" element={<Music />} />
        <Route path="/pages/pastAssessmentDashboard" element={<PastAssessmentDashboard />} />
        <Route path="/pages/SelfAssessmentCard" element={<SelfAssessmentCard />} />
        <Route path="/pages/selfAssessmentDashboard" element={<SelfAssessmentDashboard />} />
        <Route path="/pages/SelfAssessmentPage" element={<SelfAssessmentPage />} />
        <Route path="/pages/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
