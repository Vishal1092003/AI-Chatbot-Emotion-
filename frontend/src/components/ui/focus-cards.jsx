import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export function FocusCards({ theme = "light" }) {
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();
  const isDark = theme === "dark";

  const cards = [
    {
      title: "Seren",
      description: "Comforts, validates, and helps you feel genuinely heard",
      src: "/elena_logo.png",
      onClick: () => navigate("/pages/Elena"),
      gradient: "from-rose-400/20 via-amber-300/15 to-rose-500/20",
      accentColor: "rose-400",
    },
    {
      title: "Nova",
      description: "Gives clear steps, coping tips, and useful next actions",
      src: "/jess_logo.png",
      onClick: () => navigate("/pages/Jess"),
      gradient: "from-teal-400/20 via-emerald-300/15 to-amber-500/20",
      accentColor: "teal-400",
    },
    {
      title: "Journal",
      description: "Your space to reflect, write, and grow mindfully",
      src: "/journal.png",
      onClick: () => navigate("/pages/Journal"),
      gradient: "from-emerald-400/20 via-teal-300/15 to-emerald-500/20",
      accentColor: "emerald-400",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2
          className={cn(
            "text-4xl lg:text-5xl font-light mb-4",
            isDark ? "text-white/90" : "text-slate-800"
          )}
        >
          Your Wellness
          <span
            className={cn(
              "block font-bold bg-clip-text text-transparent",
              isDark
                ? "bg-gradient-to-r from-amber-100 via-teal-200 to-rose-200"
                : "bg-gradient-to-r from-teal-700 via-slate-800 to-rose-700"
            )}
          >
            Companions
          </span>
        </h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-teal-300 to-amber-300 mx-auto rounded-full"></div>
        <p
          className={cn(
            "text-lg mt-6 max-w-2xl mx-auto leading-relaxed",
            isDark ? "text-white/60" : "text-slate-600"
          )}
        >
          Discover personalized support through our intelligent wellness ecosystem
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {cards.map((card, index) => (
          <div
            key={card.title}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            onClick={card.onClick}
            className={cn(
              "group relative cursor-pointer transition-all duration-700 ease-out",
              "hover:scale-[1.02] hover:-translate-y-2",
              hovered !== null && hovered !== index && "opacity-60 scale-[0.98]"
            )}
          >
            {/* Card Container */}
            <div className={cn(
              "relative rounded-3xl backdrop-blur-xl border overflow-hidden",
              isDark
                ? "border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.05] to-white/[0.02] shadow-2xl shadow-black/20"
                : "border-slate-900/10 bg-white/75 shadow-xl shadow-teal-900/10",
              "min-h-[480px] p-8 flex flex-col items-center text-center",
              "transition-all duration-700 ease-out",
              isDark ? "hover:border-white/20 hover:shadow-3xl" : "hover:border-teal-200/80 hover:shadow-2xl"
            )}>
              
              {/* Ambient Background Glow */}
              <div className={cn(
                "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700",
                `bg-gradient-to-br ${card.gradient} blur-xl`
              )}></div>

              {/* Subtle Grid Pattern */}
              <div className="absolute inset-0 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-700"
                   style={{
                     backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                     backgroundSize: '24px 24px'
                   }}>
              </div>

              {/* Content Container */}
              <div className="relative z-10 flex flex-col items-center h-full justify-between">
                
                {/* Image Section */}
                <div className="flex-shrink-0 mb-8">
                  <div className="relative group/image">
                    {/* Outer Glow Ring */}
                    <div className={cn(
                      "absolute -inset-4 rounded-full opacity-0 group-hover:opacity-60 transition-all duration-700",
                      `bg-gradient-to-r from-${card.accentColor}/20 to-${card.accentColor}/30 blur-lg`
                    )}></div>
                    
                    {/* Main Image Container */}
                    <div className={cn(
                      "relative w-36 h-36 lg:w-40 lg:h-40 rounded-full overflow-hidden",
                      "bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm",
                      "border border-white/20 shadow-xl",
                      "group-hover:scale-110 group-hover:rotate-2 transition-all duration-700",
                      "flex items-center justify-center"
                    )}>
                      
                      {/* Inner Accent Ring */}
                      <div className={cn(
                        "absolute inset-2 rounded-full transition-all duration-700",
                        `bg-gradient-to-br from-${card.accentColor}/10 to-${card.accentColor}/20`,
                        "group-hover:from-${card.accentColor}/20 group-hover:to-${card.accentColor}/30"
                      )}></div>
                      
                      <img
                        src={card.src}
                        alt={card.title}
                        className="relative z-10 w-24 h-24 lg:w-28 lg:h-28 object-cover rounded-full filter drop-shadow-lg"
                      />

                      {/* Floating Particles */}
                      <div className={cn(
                        "absolute top-3 right-3 w-2 h-2 rounded-full transition-all duration-700",
                        `bg-${card.accentColor}/60 opacity-0 group-hover:opacity-100`,
                        "animate-pulse"
                      )}></div>
                      <div className={cn(
                        "absolute bottom-4 left-4 w-1.5 h-1.5 rounded-full transition-all duration-700 delay-200",
                        `bg-${card.accentColor}/40 opacity-0 group-hover:opacity-100`,
                        "animate-pulse"
                      )}></div>
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className="flex-grow flex flex-col justify-center space-y-6">
                  <div>
                    <h3 className={cn(
                      "text-2xl lg:text-3xl font-semibold mb-3 transition-all duration-500",
                      isDark
                        ? "text-white/90 group-hover:text-white"
                        : "text-slate-800 group-hover:text-teal-800"
                    )}>
                      {card.title}
                    </h3>
                    
                    {/* Accent Line */}
                    <div className={cn(
                      "w-12 h-0.5 mx-auto rounded-full transition-all duration-500",
                      `bg-gradient-to-r from-${card.accentColor} to-${card.accentColor}/60`,
                      "group-hover:w-20"
                    )}></div>
                  </div>
                  
                  <p className={cn(
                    "text-base leading-relaxed transition-all duration-500 max-w-xs mx-auto",
                    isDark
                      ? "text-white/70 group-hover:text-white/80"
                      : "text-slate-600 group-hover:text-slate-700"
                  )}>
                    {card.description}
                  </p>
                </div>

                {/* CTA Section */}
                <div className="flex-shrink-0 mt-8">
                  <div className={cn(
                    "px-6 py-3 rounded-full transition-all duration-500",
                    isDark
                      ? "bg-white/5 border border-white/10 group-hover:bg-white/10 group-hover:border-white/20"
                      : "bg-slate-900/[0.04] border border-slate-900/10 group-hover:bg-teal-50 group-hover:border-teal-200",
                    "group-hover:scale-105"
                  )}>
                    <span
                      className={cn(
                        "text-sm font-medium transition-colors duration-300",
                        isDark
                          ? "text-white/80 group-hover:text-white"
                          : "text-slate-700 group-hover:text-teal-800"
                      )}
                    >
                      Explore →
                    </span>
                  </div>
                </div>
              </div>

              {/* Shimmer Effect */}
              <div className={cn(
                "absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent",
                "transform -skew-x-12 -translate-x-full",
                "group-hover:translate-x-full transition-transform duration-1000 ease-out",
                "opacity-0 group-hover:opacity-100"
              )}></div>

              {/* Bottom Glow */}
              <div className={cn(
                "absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2",
                "w-3/4 h-20 opacity-0 group-hover:opacity-30 transition-opacity duration-700",
                `bg-gradient-to-t from-${card.accentColor}/20 to-transparent blur-2xl`
              )}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
