import { NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import toast from "react-hot-toast";
import {
  BarChart3, FileText, LayoutDashboard, LayoutTemplate,
  LogOut, Plus, Settings, UserRound, X,
} from "lucide-react";

import { useAuth } from "../../features/auth/context/AuthContext";
import { useSidebar } from "./SidebarContext";
import logo from "../../assets/exedu-logo.png";

const navigationItems = [
  {
    title: "Workspace",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { name: "My CVs", path: "/cvs", icon: FileText },
      { name: "Templates", path: "/templates", icon: LayoutTemplate },
      { name: "Analytics", path: "/analytics", icon: BarChart3 },
    ],
  },
  {
    title: "Personal",
    items: [
      { name: "My Profile", path: "/profile", icon: UserRound },
      { name: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

const css = `@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap');`;

const media = "pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[60%] w-full object-cover object-left-bottom [mask-image:linear-gradient(transparent,#000_35%)]";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { isMobileSidebarOpen, setMobileSidebarOpen } = useSidebar();

  const closeMenu = () => setMobileSidebarOpen(false);

  useEffect(() => {
    document.body.style.overflow = isMobileSidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileSidebarOpen]);

  const handleLogout = () => {
    closeMenu();
    toast.success("You have been logged out successfully.", { duration: 2500 });
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
      <style>{css}</style>

      {isMobileSidebarOpen && (
        <button
          type="button"
          onClick={closeMenu}
          aria-label="Close navigation menu"
          className="fixed inset-x-0 bottom-0 top-[72px] z-40 bg-black/50 backdrop-blur-sm sm:top-[82px] md:hidden"
        />
      )}

      <aside
        className={`fixed bottom-0 left-0 top-[72px] z-50 isolate flex w-[280px] flex-col overflow-hidden border-r border-[#E4E4E7] bg-[#F9F9F9] font-['Manrope',sans-serif] text-[#0B0B0C] transition-transform duration-300 sm:top-[82px] md:inset-y-0 md:w-[268px] md:translate-x-0 ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <video
          className={`${media} motion-reduce:hidden`}
          src="/videos/exedu-hero.mp4?v=6"
          poster="/videos/exedu-hero-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        <img src="/videos/exedu-hero-poster.jpg" alt="" className={`${media} hidden motion-reduce:block`} />

        {/* Brand */}
        <div className="flex h-[92px] shrink-0 items-center justify-between gap-3 px-6">
          <img src={logo} alt="EXEDU Hybrid Ai Education" className="w-[140px] max-w-full" />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close sidebar"
            className="rounded-xl border border-[#E4E4E7] bg-white p-1.5 md:hidden"
          >
            <X size={16} />
          </button>
        </div>

        {/* Create CV: a blank page with a folded corner */}
        <div className="px-5 pt-1">
          <button
            type="button"
            onClick={() => {
              closeMenu();
              navigate("/templates");
            }}
            className="group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white p-2.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B0B0C] text-white">
              <Plus size={18} className="transition duration-300 group-hover:rotate-180" />
            </span>
            <span>
              <span className="block text-[13px] font-bold">Create New CV</span>
              <span className="block text-[11px] text-[#62626A]">Start from a template</span>
            </span>
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 h-4 w-4 rounded-bl-lg bg-[#E4E4E7] transition-all group-hover:h-6 group-hover:w-6"
            />
          </button>
        </div>

        {/* Navigation: folder tabs pulled out from the left edge */}
        <nav className="flex-1 space-y-5 overflow-y-auto py-6 pr-4">
          {navigationItems.map((group) => (
            <div key={group.title}>
              <p className="mb-2 flex items-center gap-2 pl-5 text-[11px] font-bold text-[#62626A]">
                {group.title}

              </p>
              <div className="space-y-1.5">
                {group.items.map(({ name, path, icon: Icon }) => (
                  <NavLink
                    key={path}
                    to={path}
                    end={path === "/dashboard"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `group flex min-h-[42px] items-center gap-3 rounded-r-full py-1.5 pl-5 pr-1.5 text-[13px] font-semibold transition-all duration-300 ${isActive
                        ? "bg-[#E4E4E7]/80 !text-[#0B0B0C]"
                        : "mr-6 !text-[#2A2A2E] hover:mr-2 hover:bg-black/5"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon size={18} className="shrink-0 transition-transform group-hover:-rotate-12" />
                        <span className="flex-1">{name}</span>
                        <span
                          aria-hidden="true"
                          className={`mr-3 h-2 w-2 rounded-full ${isActive ? "bg-[#0B0B0C]" : "bg-transparent"}`}
                        />
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Account */}
        <div className="m-3 shrink-0 rounded-2xl bg-white/80 p-2.5 shadow-sm backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E4E4E7] text-sm font-bold">
              {user?.full_name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold">{user?.full_name || "User"}</p>
              <p className="mt-1 truncate text-[10px] text-[#62626A]">{user?.email || ""}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out"
              title="Log out"
              className="rounded-xl p-2 text-[#62626A] transition hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}