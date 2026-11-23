import { Link, useLocation } from "react-router";
import { Bell, Settings, User } from "lucide-react";

export function Navigation() {
  const location = useLocation();
  const path = location.pathname;
  
  if (path === "/") return null; // No nav on welcome page

  const tabs = [
    { name: "朝堂总览", path: "/court" },
    { name: "旨意工坊", path: "/edict" },
    { name: "勋章圣殿", path: "/honors" },
    { name: "藏经阁", path: "/skills" },
    { name: "工部作坊", path: "/workflow" },
    { name: "双星桥", path: "/bridge" },
    { name: "吏部", path: "/hr" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-[#1A1F2E]/80 backdrop-blur-md border-b border-[var(--color-accent-gold)]/20 z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="font-serif text-xl font-bold text-[var(--color-accent-gold)]">YYC³ Dynasty</h1>
        <div className="text-xs text-[var(--color-text-secondary)] flex items-center gap-2">
          <span>{tabs.find(t => t.path === path)?.name || "朝堂"}</span>
        </div>
      </div>
      
      <div className="flex gap-6">
        {tabs.map(tab => (
          <Link
            key={tab.path}
            to={tab.path}
            className={`text-sm font-medium px-2 py-4 border-b-2 transition-colors ${
              path.startsWith(tab.path)
                ? "border-[var(--color-accent-gold)] text-[var(--color-accent-gold)]"
                : "border-transparent text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)]/80"
            }`}
          >
            {tab.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/30 flex items-center justify-center">
            <User size={16} className="text-[var(--color-accent-gold)]" />
          </div>
          <span className="text-xs">皇帝</span>
        </div>
        <button className="relative text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[var(--color-accent-vermillion)]"></span>
        </button>
        <button className="text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
          <Settings size={18} />
        </button>
      </div>
    </nav>
  );
}
