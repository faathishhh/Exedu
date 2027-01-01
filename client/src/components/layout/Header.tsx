import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Bell, Menu, BookOpen } from "lucide-react";

import { useAuth } from "../../features/auth/context/AuthContext";
import { useSidebar } from "./SidebarContext";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/cvs": "My CVs",
  "/templates": "Templates",
  "/analytics": "Analytics",
  "/profile": "My Profile",
  "/settings": "Settings",
  "/user-guide": "User Guide",
};

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const { user } = useAuth();
  const { setMobileSidebarOpen } = useSidebar();

  const currentPage = pageTitles[location.pathname] || "EXEDU";

  const currentHour = new Date().getHours();

  const greeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 17
        ? "Good afternoon"
        : "Good evening";

  const firstName = user?.full_name?.split(" ")[0] || "there";

  const initials = user?.full_name
    ? user.full_name
        .split(" ")
        .map((name) => name[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  const handleNotifications = () => {
    toast("Notifications are coming soon!", {
      duration: 3000,
    });
  };

  const handleUserGuide = () => {
    navigate("/user-guide");
  };

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-[#E4E4E7] bg-[#F9F9F9]/85 px-4 font-['Manrope',sans-serif] backdrop-blur-xl sm:h-[82px] sm:px-8 lg:px-10">
      <div className="absolute inset-x-0 bottom-[-1px] h-px bg-gradient-to-r from-transparent via-[#0B0B0C] to-transparent" />

      {/* Left: Mobile Menu and Page Title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B0B0C] text-white md:hidden"
        >
          <Menu size={18} />
        </button>

        <h1 className="truncate text-xl font-extrabold tracking-tight text-[#0B0B0C] sm:text-2xl">
          {currentPage}
        </h1>
      </div>

      {/* Right: Greeting, Guide, Notifications and Avatar */}
      <div className="flex shrink-0 items-center gap-2 rounded-full border border-[#E4E4E7] bg-white p-1.5 shadow-lg shadow-black/5">
        {/* Greeting */}
        <div className="hidden pl-4 pr-2 text-right lg:block">
          <p className="text-xs font-bold text-[#0B0B0C]">
            {greeting}, {firstName}!
          </p>

          <p className="mt-0.5 text-[10px] text-[#62626A]">
            Let's build something great today.
          </p>
        </div>

        {/* User Guide */}
        <button
          type="button"
          onClick={handleUserGuide}
          aria-label="Open User Guide"
          title="User Guide"
          className="group flex h-10 items-center justify-center gap-2 rounded-full bg-[#0B0B0C]/10 px-3 text-[#0B0B0C] transition hover:bg-[#0B0B0C] hover:text-[#FFFFFF]"
        >
          <BookOpen size={18} className="transition-transform group-hover:scale-110" />
          <span className="hidden text-xs font-bold sm:inline">
            User Guide
          </span>
        </button>

        {/* Notifications */}
        <button
          type="button"
          onClick={handleNotifications}
          aria-label="Notifications"
          title="Notifications"
          className="group relative flex h-10 w-10 items-center justify-center rounded-full text-[#0B0B0C] transition hover:bg-[#0B0B0C]/10"
        >
          <Bell size={18} className="transition-transform group-hover:rotate-12" />
          <span className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-[#0B0B0C] ring-2 ring-white" />
        </button>

        {/* User Avatar */}
        <div
          title={user?.full_name || "User"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B0B0C] text-xs font-extrabold text-[#FFFFFF] ring-1 ring-[#0B0B0C]"
        >
          {initials}
        </div>
      </div>
    </header>
  );
}