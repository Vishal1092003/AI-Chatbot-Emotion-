import React, { useEffect, useState } from "react";
import { LogOut, Menu, Moon, Sun, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ theme = "light", onToggleTheme }) {
  const navigate = useNavigate();
  const isDark = theme === "dark";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navbarHeight = 64;
      const offsetPosition = el.offsetTop - navbarHeight - 20;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setActiveSection(id);
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: "top", label: "Top" },
    { id: "FocusCards", label: "Journal" },
    { id: "SelfAssessment", label: "AI Assessment" },
    { id: "music", label: "Music" },
    { id: "quotes", label: "Quotes" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/pages/login", { replace: true });
  };

  const openLogoutConfirm = () => {
    setIsMobileMenuOpen(false);
    setShowLogoutConfirm(true);
  };

  return (
    <>
      <nav
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? isDark
              ? "border-b border-white/10 bg-slate-950/35 backdrop-blur-lg"
              : "border-b border-slate-900/10 bg-white/65 backdrop-blur-lg"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div
            className={`mt-3 flex h-16 items-center justify-between gap-4 rounded-2xl border px-4 shadow-lg backdrop-blur-2xl transition-all duration-300 ${
              isDark
                ? "border-white/15 bg-slate-950/45 shadow-black/20"
                : "border-white/45 bg-white/30 shadow-teal-950/10"
            }`}
          >
            <div className="flex shrink-0 items-center gap-3">
              <div
                className={`grid h-10 w-10 place-items-center rounded-2xl border shadow-sm ${
                  isDark
                    ? "border-white/15 bg-white/10"
                    : "border-white/50 bg-white/55"
                }`}
              >
                <img
                  src="/emora-chatbot-logo.svg"
                  alt=""
                  className="h-7 w-7 object-contain"
                />
              </div>
              <div className="leading-none">
                <span
                  className={`block bg-clip-text text-xl font-black tracking-[0.16em] text-transparent ${
                    isDark
                      ? "bg-gradient-to-r from-amber-100 via-white to-teal-100"
                      : "bg-gradient-to-r from-slate-950 via-teal-950 to-rose-950"
                  }`}
                >
                  EMORA
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-[0.38em] ${isDark ? "text-white/55" : "text-slate-700"}`}>
                  AI
                </span>
              </div>
            </div>

            <div
              className={`hidden items-center rounded-2xl border p-1 md:flex ${
                isDark
                  ? "border-white/10 bg-white/[0.06]"
                  : "border-white/45 bg-white/35"
              }`}
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    activeSection === item.id
                      ? isDark
                        ? "bg-white/12 text-amber-100 shadow-sm"
                        : "bg-white/75 text-teal-950 shadow-sm"
                      : isDark
                        ? "text-white/80 hover:text-teal-200"
                        : "text-slate-700 hover:bg-white/45 hover:text-teal-900"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <button
                type="button"
                onClick={onToggleTheme}
                className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border backdrop-blur-sm transition-all duration-200 ${
                  isDark
                    ? "border-white/15 bg-white/10 text-amber-100 hover:border-amber-200/50 hover:bg-amber-300/15"
                    : "border-white/50 bg-white/55 text-slate-800 shadow-sm hover:border-teal-300/60 hover:bg-white/80"
                }`}
                aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                title={`Switch to ${isDark ? "light" : "dark"} mode`}
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <Link
                to="/books"
                className={`cursor-pointer rounded-2xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isDark
                    ? "text-white/80 hover:bg-white/10 hover:text-teal-100"
                    : "text-slate-800 hover:bg-white/55 hover:text-teal-950"
                }`}
              >
                Books
              </Link>
              <button
                type="button"
                onClick={openLogoutConfirm}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold backdrop-blur-sm transition-all duration-200 ${
                  isDark
                    ? "border-white/20 bg-white/10 text-white/90 hover:border-rose-200/50 hover:bg-rose-500/20 hover:text-white"
                    : "border-white/50 bg-white/55 text-rose-800 shadow-sm hover:bg-rose-50/90"
                }`}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>

            <div className="md:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`cursor-pointer p-2 ${
                  isDark ? "text-white/80 hover:text-white" : "text-slate-700 hover:text-teal-700"
                }`}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        <div
          className={`absolute left-4 right-4 top-24 rounded-2xl border transition-all duration-300 ${
            isDark
              ? "border-white/20 bg-gradient-to-br from-teal-700/85 via-slate-800/85 to-rose-700/85"
              : "border-slate-900/10 bg-white/90 shadow-2xl"
          } ${
            isMobileMenuOpen
              ? "translate-y-0 scale-100 opacity-100"
              : "-translate-y-2 scale-95 opacity-0"
          }`}
        >
          <div className="p-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full cursor-pointer rounded-xl px-4 py-3 text-left font-medium transition duration-200 ${
                  activeSection === item.id
                    ? isDark
                      ? "bg-white/20 text-amber-100"
                      : "bg-teal-50 text-teal-800"
                    : isDark
                      ? "text-white/90 hover:bg-white/10 hover:text-white"
                      : "text-slate-700 hover:bg-slate-100 hover:text-teal-800"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className={`mx-4 mb-2 flex w-[calc(100%-2rem)] cursor-pointer items-center gap-2 rounded-xl px-4 py-3 text-left font-semibold transition duration-200 ${
              isDark
                ? "bg-white/10 text-white hover:bg-white/15"
                : "bg-teal-50 text-teal-800 hover:bg-teal-100"
            }`}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {isDark ? "Light Mode" : "Dark Mode"}
          </button>
          <Link
            to="/books"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`mx-4 block cursor-pointer rounded-xl px-4 py-3 text-left font-medium transition duration-200 ${
              isDark
                ? "text-white/90 hover:bg-white/10 hover:text-white"
                : "text-slate-700 hover:bg-slate-100 hover:text-teal-800"
            }`}
          >
            Books
          </Link>
          <button
            type="button"
            onClick={() => {
              openLogoutConfirm();
            }}
            className={`mx-4 mb-4 mt-2 flex w-[calc(100%-2rem)] cursor-pointer items-center gap-2 rounded-xl px-4 py-3 text-left font-semibold transition duration-200 ${
              isDark
                ? "bg-rose-500/20 text-white hover:bg-rose-500/30"
                : "bg-rose-50 text-rose-700 hover:bg-rose-100"
            }`}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/45 px-4 backdrop-blur-sm">
          <div
            className={`w-full max-w-sm rounded-3xl border p-6 shadow-2xl ${
              isDark
                ? "border-white/15 bg-slate-950/90 text-white"
                : "border-white/50 bg-white/90 text-slate-900"
            }`}
          >
            <div
              className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl ${
                isDark ? "bg-rose-500/20 text-rose-100" : "bg-rose-50 text-rose-700"
              }`}
            >
              <LogOut className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold">Logout from EMORA AI?</h2>
            <p className={`mt-2 text-sm leading-6 ${isDark ? "text-white/70" : "text-slate-600"}`}>
              Are you sure you want to end this session?
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className={`flex-1 cursor-pointer rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                  isDark
                    ? "border-white/15 bg-white/10 text-white hover:bg-white/15"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                No
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 cursor-pointer rounded-2xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
              >
                Yes, logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
