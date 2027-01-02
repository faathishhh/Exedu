import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  BarChart3, Bell, BookOpen, FileText, LayoutDashboard,
  LayoutTemplate, Menu, Settings, UserRound,
} from "lucide-react";

import { useAuth } from "../../features/auth/context/AuthContext";
import { useSidebar } from "./SidebarContext";

const pages = {
  "/dashboard": { title: "Dashboard", note: "Your progress at a glance", icon: LayoutDashboard },
  "/cvs": { title: "My CVs", note: "All your documents in one place", icon: FileText },
  "/templates": { title: "Templates", note: "Pick your next design", icon: LayoutTemplate },
  "/analytics": { title: "Analytics", note: "See how your CVs perform", icon: BarChart3 },
  "/profile": { title: "My Profile", note: "Your professional identity", icon: UserRound },
  "/settings": { title: "Settings", note: "Manage your account", icon: Settings },
  "/user-guide": { title: "User Guide", note: "Learn how EXEDU works", icon: BookOpen },
};

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setMobileSidebarOpen } = useSidebar();

  const page = pages[location.pathname as keyof typeof pages] || {
    title: "EXEDU",
    note: "Build your future",
    icon: LayoutDashboard,
  };
  const PageIcon = page.icon;

  const now = new Date();
  const currentHour = now.getHours();
  const greeting =
    currentHour < 12 ? "Good morning" : currentHour < 17 ? "Good afternoon" : "Good evening";
  const today = now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

  const firstName = user?.full_name?.split(" ")[0] || "there";
  const initials = user?.full_name
    ? user.full_name.split(" ").map((name) => name[0]).slice(0, 2).join("").toUpperCase()
    : "U";

  const handleNotifications = () => {
    toast("Notifications are coming soon!", { duration: 3000 });
  };

  const handleUserGuide = () => {
    navigate("/user-guide");
  };

  const sticker =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#0B0B0C] bg-white text-[#0B0B0C] shadow-[3px_3px_0_#0B0B0C] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-[#D4D4D8] hover:shadow-[1px_1px_0_#0B0B0C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0B0C]";

  // Curved corners where the folder tab meets the bottom line
  const curve = "absolute bottom-0 h-4 w-4";

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-2 border-b-2 border-[#0B0B0C] bg-[#F9F9F9] px-3 font-['Manrope',sans-serif] sm:h-[82px] sm:px-8">
      <div className="flex min-w-0 items-center gap-2 self-stretch">
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="Open navigation menu"
          className={`${sticker} md:hidden`}
        >
          <Menu size={18} />
        </button>

        {/* Folder tab */}
        <div className="relative ml-2 flex min-w-0 items-center gap-3 self-end rounded-t-2xl bg-[#0B0B0C] px-3 py-2.5 text-white sm:ml-4 sm:px-6 sm:py-3.5">
          <span className={`${curve} -left-4 bg-[radial-gradient(circle_at_0_0,transparent_16px,#0B0B0C_16.5px)]`} />
          <span className={`${curve} -right-4 bg-[radial-gradient(circle_at_100%_0,transparent_16px,#0B0B0C_16.5px)]`} />

          <div className="hidden h-9 w-9 shrink-0 -rotate-6 items-center justify-center rounded-lg bg-[#D4D4D8] text-[#0B0B0C] sm:flex">
            <PageIcon size={19} />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-extrabold leading-tight sm:text-xl">{page.title}</h1>
            <p className="hidden truncate text-[11px] text-white/65 sm:block">{page.note}</p>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="mr-2 hidden text-right xl:block">
          <p className="text-sm font-extrabold text-[#0B0B0C]">
            {greeting},{" "}
            <span className="bg-[linear-gradient(transparent_55%,#D4D4D8_55%)] px-1">{firstName}</span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#62626A]">{today}</p>
        </div>

        <button type="button" onClick={handleUserGuide} aria-label="Open User Guide" title="User Guide" className={sticker}>
          <BookOpen size={18} />
        </button>

        <button type="button" onClick={handleNotifications} aria-label="Notifications" title="Notifications" className={`${sticker} relative`}>
          <Bell size={18} />
          <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#0B0B0C] bg-[#D4D4D8]" />
        </button>

        <div
          title={user?.full_name || "User"}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B0B0C] text-xs font-extrabold text-[#D4D4D8] ring-2 ring-[#D4D4D8] ring-offset-2 ring-offset-[#0B0B0C]"
        >
          {initials}
        </div>
      </div>
    </header>
  );
}