import { cn } from "@/lib/utils";
import React from "react";

export const AuroraBackground = ({
  className,
  children,
  theme = "light",
  ...props
}) => {
  const isDark = theme === "dark";

  return (
    <main>
      <div
        className={cn(
          "relative flex min-h-screen flex-col items-center justify-center overflow-hidden transition-colors duration-500",
          isDark
            ? "bg-[#08161f] text-white"
            : "bg-[#7fa99f] text-slate-900",
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-500",
            isDark ? "opacity-100" : "opacity-95"
          )}
          style={{
            backgroundImage: isDark
              ? "linear-gradient(135deg, #08161f 0%, #123d3a 48%, #251f3c 100%)"
              : "linear-gradient(135deg, #6f9f98 0%, #86b7ad 38%, #b89f7b 72%, #9f7f95 100%)",
          }}
        />

        <div
          className={cn(
            "absolute inset-0 opacity-35 transition-opacity duration-500",
            isDark ? "mix-blend-screen" : "mix-blend-multiply"
          )}
          style={{
            backgroundImage: isDark
              ? "linear-gradient(120deg, transparent 0%, rgba(45, 212, 191, 0.22) 28%, transparent 54%, rgba(251, 191, 36, 0.16) 76%, transparent 100%)"
              : "linear-gradient(120deg, transparent 0%, rgba(255, 255, 255, 0.22) 28%, transparent 55%, rgba(15, 118, 110, 0.16) 76%, transparent 100%)",
            backgroundSize: "220% 220%",
            animation: "emora-bg-drift 18s ease-in-out infinite alternate",
          }}
        />

        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-500",
            isDark ? "opacity-[0.08]" : "opacity-[0.10]"
          )}
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />

        <style>{`
          @keyframes emora-bg-drift {
            from { background-position: 0% 50%; }
            to { background-position: 100% 50%; }
          }
        `}</style>

        {children}
      </div>
    </main>
  );
};
