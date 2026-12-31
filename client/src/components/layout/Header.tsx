import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { Bell, Menu } from "lucide-react";

import { useAuth } from "../../features/auth/context/AuthContext";
import { useSidebar } from "./SidebarContext";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/cvs": "My CVs",
  "/templates": "Templates",
  "/analytics": "Analytics",
  "/profile": "My Profile",
  "/settings": "Settings",
};

export default function Header() {
  const location = useLocation();
  const { user } = useAuth();
  const { setMobileSidebarOpen } = useSidebar();

  const currentPage = pageTitles[location.pathname] || "EXEDU";
  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? "Good morning" : currentHour < 17 ? "Good afternoon" : "Good evening";
  const firstName = user?.full_name?.split(" ")[0] || "there";
  const initials = user?.full_name
    ? user.full_name.split(" ").map((name) => name[0]).slice(0, 2).join("").toUpperCase()
    : "U";

  const handleNotifications = () => {
    toast("Notifications are coming soon!", { duration: 3000 });
  };

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-[#9630FF]/15 bg-[#F8F6FC]/80 px-4 font-['Sora',sans-serif] backdrop-blur-xl sm:h-[82px] sm:px-8 lg:px-10">
      <div className="absolute inset-x-0 bottom-[-1px] h-px bg-gradient-to-r from-transparent via-[#9630FF] to-transparent" />

      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#21152F] text-white md:hidden"
        >
          <Menu size={18} />
        </button>
        <h1 className="truncate bg-gradient-to-r from-[#21152F] via-[#7541FF] to-[#C11AFF] bg-clip-text text-xl font-extrabold tracking-tight text-transparent sm:text-2xl">
          {currentPage}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2 rounded-full border border-white bg-white/80 p-1.5 shadow-lg shadow-[#9630FF]/10">
        <div className="hidden pl-4 pr-2 text-right lg:block">
          <p className="text-xs font-bold text-[#21152F]">
            {greeting}, {firstName}!
          </p>
          <p className="mt-0.5 text-[10px] text-[#939597]">Let's build something great today.</p>
        </div>

        <button
          type="button"
          onClick={handleNotifications}
          aria-label="Notifications"
          title="Notifications"
          className="group relative flex h-10 w-10 items-center justify-center rounded-full text-[#7541FF] transition hover:bg-[#9630FF]/10"
        >
          <Bell size={18} className="transition-transform group-hover:rotate-12" />
          <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-[#C11AFF] ring-2 ring-white" />
        </button>

        <div
          title={user?.full_name || "User"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#7541FF] via-[#9630FF] to-[#C11AFF] text-xs font-extrabold text-white"
        >
          {initials}
        </div>
      </div>
    </header>
  );
}