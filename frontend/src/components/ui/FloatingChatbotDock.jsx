import { MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const chatbots = [
  {
    name: "Seren",
    description: "Comfort",
    path: "/pages/Elena",
  },
  {
    name: "Nova",
    description: "Tips",
    path: "/pages/Jess",
  },
];

export default function FloatingChatbotDock() {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {chatbots.map((bot) => (
        <button
          key={bot.name}
          type="button"
          onClick={() => navigate(bot.path)}
          className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-white/20 bg-slate-950/70 px-3 py-3 text-left text-white shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-200/50 hover:bg-slate-900/90 hover:shadow-teal-900/40"
          aria-label={`Open ${bot.name} chatbot`}
        >
          <div className="relative h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br from-teal-400/20 to-rose-400/20 p-1 shadow-lg">
            <img
              src="/emora-chatbot-logo.svg"
              alt=""
              className="h-full w-full rounded-xl object-cover"
            />
            <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-amber-300 text-slate-900 shadow-md">
              <MessageCircle className="h-3 w-3" />
            </span>
          </div>
          <div className="hidden min-w-[92px] sm:block">
            <p className="text-sm font-semibold leading-tight">{bot.name}</p>
            <p className="text-xs text-white/60">{bot.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
