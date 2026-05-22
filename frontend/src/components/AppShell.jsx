import { Activity, BarChart3, History, LogOut, Sparkles } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../services/auth-context";

const navigation = [
  { to: "/", label: "Dashboard", icon: BarChart3 },
  { to: "/historico", label: "Historico", icon: History }
];

export default function AppShell({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="border-b border-line bg-[#0d1218]/95 px-5 py-4 backdrop-blur lg:min-h-screen lg:border-b-0 lg:border-r lg:p-6">
        <div className="flex items-center justify-between gap-4 lg:block">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-400 text-slate-950">
              <Activity size={24} />
            </div>
            <div>
              <strong className="block text-lg">Emocionometro</strong>
              <span className="text-xs text-muted">saude emocional</span>
            </div>
          </div>
          <button className="btn-secondary px-3 lg:hidden" onClick={logout} title="Sair">
            <LogOut size={18} />
          </button>
        </div>

        <nav className="mt-5 flex gap-2 overflow-x-auto lg:mt-10 lg:block lg:space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => [
                  "inline-flex min-h-11 items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium transition lg:flex",
                  isActive
                    ? "bg-teal-400 text-slate-950"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                ].join(" ")}
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="panel mt-10 hidden p-4 lg:block">
          <Sparkles className="mb-3 text-amber-300" size={20} />
          <p className="text-sm font-semibold text-slate-100">{user?.nome}</p>
          <p className="mt-1 break-all text-xs text-muted">{user?.email}</p>
          <button className="btn-secondary mt-4 w-full" onClick={logout}>
            <LogOut size={17} />
            Sair
          </button>
        </div>
      </aside>

      <main className="px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
        {children}
      </main>
    </div>
  );
}
