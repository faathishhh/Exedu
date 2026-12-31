
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";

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
    currentHour < 12
      ? "Good morning"
      : currentHour < 17
        ? "Good afternoon"
        : "Good evening";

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

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#E9E9F1] bg-white/95 px-4 backdrop-blur-md sm:h-[82px] sm:px-8 lg:px-10">
      {/* Left section */}
      <div className="flex min-w-0 items-center gap-4">
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="Open navigation menu"
          className="flex h-10 items-center gap-2 rounded-lg border border-[#E9E9F1] px-3 text-[10px] font-bold tracking-[0.12em] text-[#55546A] transition hover:border-[#D9D3FF] hover:bg-[#F5F3FF] hover:text-[#6255E7] md:hidden"
        >
          <span className="flex flex-col gap-[3px]" aria-hidden="true">
            <span className="h-[2px] w-4 rounded-full bg-current" />
            <span className="h-[2px] w-3 rounded-full bg-current" />
          </span>
          MENU
        </button>

        <div className="min-w-0">
          <div className="mb-1 hidden items-center gap-2 text-[10px] font-medium tracking-[0.12em] text-[#AAA9B7] sm:flex">
            <span>EXEDU</span>
            <span className="text-[#C7C5D1]">/</span>
            <span className="font-bold text-[#6255E7]">
              {currentPage.toUpperCase()}
            </span>
          </div>

          <h1 className="truncate text-lg font-bold tracking-[-0.04em] text-[#17182B] sm:text-[22px]">
            {currentPage}
          </h1>
        </div>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        <div className="hidden text-right sm:block">
          <p className="text-xs font-semibold text-[#333248]">
            {greeting},{" "}
            {user?.full_name?.split(" ")[0] || "there"}!
          </p>

          <p className="mt-1 text-[10px] text-[#A3A2B0]">
            Let's build something great today.
          </p>
        </div>

        <div className="hidden h-8 w-px bg-[#EEEEF4] sm:block" />

        <button
          type="button"
          onClick={handleNotifications}
          aria-label="Notifications"
          title="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9E9F1] text-[#77768A] transition hover:border-[#D9D3FF] hover:bg-[#F5F3FF] hover:text-[#6255E7]"
        >
          {/* Notification bell retained */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[19px] w-[19px]"
            aria-hidden="true"
          >
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
          </svg>

          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
        </button>
        <div
          title={user?.full_name || "User"}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4DFFF] bg-[#F0EEFF] text-xs font-bold tracking-wide text-[#6255E7]"
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
