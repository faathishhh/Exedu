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
        className={`fixed bottom-0 left-0 top-[72px] z-50 isolate flex w-[280px] flex-col overflow-hidden border-r border-black/10 bg-[#F9F9F9] font-['Manrope',sans-serif] text-[#0B0B0C] transition-transform duration-300 sm:top-[82px] md:inset-y-0 md:w-[268px] md:translate-x-0 ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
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
        <div className="flex h-[92px] shrink-0 items-center justify-between gap-3 border-b border-black/10 px-6">
          <img src={logo} alt="EXEDU Hybrid Ai Education" className="w-[176px] max-w-full" />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close sidebar"
            className="rounded-full border border-black/15 p-2 md:hidden"
          >
            <X size={16} />
          </button>
        </div>

        {/* Create CV */}
        <div className="px-4 pt-5">
          <button
            type="button"
            onClick={() => {
              closeMenu();
              navigate("/templates");
            }}
            className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#0B0B0C] py-3.5 text-sm font-bold text-white shadow-lg shadow-black/25 transition hover:-translate-y-0.5"
          >
            <Plus size={18} className="transition duration-300 group-hover:rotate-90" />
            Create New CV
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {navigationItems.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 text-[11px] font-semibold text-[#62626A]">{group.title}</p>
              <div className="space-y-1">
                {group.items.map(({ name, path, icon: Icon }) => (
                  <NavLink
                    key={path}
                    to={path}
                    end={path === "/dashboard"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[13px] font-semibold transition duration-200 ${isActive
                        ? "bg-[#0B0B0C] !text-white shadow-lg shadow-black/25"
                        : "!text-[#2A2A2E] hover:translate-x-1 hover:bg-black/5"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${isActive ? "bg-white text-[#0B0B0C]" : "bg-black/5"}`}>
                          <Icon size={16} />
                        </span>
                        {name}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Account */}
        <div className="m-3 shrink-0 rounded-3xl border border-black/10 bg-white/85 p-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B0B0C] text-sm font-bold text-white">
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
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}