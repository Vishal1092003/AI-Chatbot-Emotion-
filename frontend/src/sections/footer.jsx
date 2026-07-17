import React from "react";
import { Bot, Heart, Facebook, Twitter, Instagram, Shield, FileText } from "lucide-react";

export default function Footer({ theme = "light" }) {
  const isDark = theme === "dark";
  const socialLinkClass = isDark
    ? "bg-white/20 border-white/30 text-white/70 hover:text-white hover:bg-white/30"
    : "bg-white/55 border-slate-900/10 text-slate-700 hover:text-teal-800 hover:bg-white/80";

  return (
    <footer
      className={`relative z-10 w-full border-t backdrop-blur-xl ${
        isDark
          ? "border-white/20 bg-slate-950/20"
          : "border-slate-900/10 bg-white/35"
      }`}
    >
      <div className="w-full px-6 py-8">
        <div className="flex flex-col items-center justify-between space-y-6 md:flex-row md:space-y-0">
          <div className="flex items-center space-x-3">
            <div
              className={`rounded-xl border p-2 backdrop-blur-sm ${
                isDark
                  ? "border-amber-200/30 bg-teal-400/20"
                  : "border-teal-700/20 bg-teal-50/80"
              }`}
            >
              <Bot className={`h-5 w-5 ${isDark ? "text-amber-100" : "text-teal-800"}`} />
            </div>
            <div>
              <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                EMORA AI
              </h3>
              <p className={`text-xs ${isDark ? "text-white/70" : "text-slate-700"}`}>
                Your wellness companion
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <a href="#" className={`rounded-lg border p-2 backdrop-blur-sm transition-all ${socialLinkClass}`}>
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" className={`rounded-lg border p-2 backdrop-blur-sm transition-all ${socialLinkClass}`}>
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className={`rounded-lg border p-2 backdrop-blur-sm transition-all ${socialLinkClass}`}>
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className={`my-6 border-t ${isDark ? "border-white/20" : "border-slate-900/10"}`} />

        <div
          className={`flex flex-col items-center justify-between space-y-3 text-sm md:flex-row md:space-y-0 ${
            isDark ? "text-white/70" : "text-slate-700"
          }`}
        >
          <div className="flex items-center space-x-4">
            <span>2026 EMORA AI</span>
            <a
              href="/privacy"
              className={`flex items-center space-x-1 transition-colors ${
                isDark ? "hover:text-white" : "hover:text-teal-900"
              }`}
            >
              <Shield className="h-3 w-3" />
              <span>Privacy</span>
            </a>
            <a
              href="/terms"
              className={`flex items-center space-x-1 transition-colors ${
                isDark ? "hover:text-white" : "hover:text-teal-900"
              }`}
            >
              <FileText className="h-3 w-3" />
              <span>Terms</span>
            </a>
          </div>

          <div className={`flex items-center space-x-2 ${isDark ? "text-white/80" : "text-slate-700"}`}>
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-400" />
            <span>for your wellbeing</span>
          </div>
        </div>

        <div
          className={`mt-6 rounded-lg border p-3 text-center backdrop-blur-sm ${
            isDark
              ? "border-white/20 bg-white/10"
              : "border-slate-900/10 bg-white/55"
          }`}
        >
          <p className={`text-sm ${isDark ? "text-white/90" : "text-slate-800"}`}>
            <strong>Crisis Support:</strong> Call 112 or local emergency services if you need immediate help.
          </p>
        </div>
      </div>
    </footer>
  );
}
