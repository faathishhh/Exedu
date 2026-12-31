
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import toast from "react-hot-toast";

import { useAuth } from "../../features/auth/context/AuthContext";
import { useSidebar } from "./SidebarContext";
import logo from "../../assets/exedu-logo.png";

const navigationItems = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Dashboard", path: "/dashboard", number: "01" },
      { name: "My CVs", path: "/cvs", number: "02" },
      { name: "Templates", path: "/templates", number: "03" },
      { name: "Analytics", path: "/analytics", number: "04" },
    ],
  },
  {
    title: "PERSONAL",
    items: [
      { name: "My Profile", path: "/profile", number: "05" },
      { name: "Settings", path: "/settings", number: "06" },
    ],
  },
];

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

    toast.success("You have been logged out successfully.", {
      duration: 2500,
    });

    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {isMobileSidebarOpen && (
        <button
          type="button"
          onClick={closeMenu}
          aria-label="Close navigation menu"
          className="fixed inset-x-0 bottom-0 top-[82px] z-40 bg-[#17182B]/40 backdrop-blur-[3px] md:hidden"
        />
      )}

      <aside
        className={`fixed bottom-0 left-0 top-[82px] z-50 flex w-[280px] flex-col border-r border-[#E9E9F1] bg-white transition-transform duration-300 md:inset-y-0 md:w-[260px] ${
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        {/* Brand */}
        <div className="flex h-[82px] shrink-0 items-center justify-between border-b border-[#EEEEF4] px-7">
          <img
            src={logo}
            alt="EXEDU"
            className="h-10 max-w-[150px] object-contain"
          />

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close sidebar"
            className="rounded-lg px-2 py-2 text-[10px] font-bold tracking-[0.12em] text-gray-500 transition hover:bg-[#F4F2FF] hover:text-[#6255E7] md:hidden"
          >
            CLOSE
          </button>
        </div>

        {/* Create CV */}
        <div className="px-5 pt-7">
          <button
            type="button"
            onClick={() => {
              closeMenu();
              navigate("/templates");
            }}
            className="group flex w-full items-center justify-between rounded-xl bg-[#6255E7] px-4 py-3.5 text-left text-sm font-semibold text-white shadow-[0_8px_20px_rgba(98,85,231,0.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#5144D5]"
          >
            <span>Create New CV</span>
            <span className="text-xl font-light transition-transform duration-200 group-hover:translate-x-1">
              +
            </span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-9 overflow-y-auto px-5 py-9">
          {navigationItems.map((group) => (
            <div key={group.title}>
              <div className="mb-4 flex items-center gap-3 px-2">
                <span className="h-px w-5 bg-[#B9B1F5]" />
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#9896A8]">
                  {group.title}
                </p>
              </div>

              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/dashboard"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 overflow-hidden rounded-lg px-3 py-3 transition-all duration-200 ${
                        isActive
                          ? "bg-[#F2F0FF] text-[#6255E7]"
                          : "text-[#77778A] hover:bg-[#F8F8FC] hover:text-[#17182B]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`w-6 text-[10px] font-semibold tabular-nums transition-colors ${
                            isActive
                              ? "text-[#6255E7]"
                              : "text-[#B5B4C1] group-hover:text-[#6255E7]"
                          }`}
                        >
                          {item.number}
                        </span>

                        <span className="flex-1 text-[13px] font-semibold tracking-[-0.01em]">
                          {item.name}
                        </span>

                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#6255E7]" />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Account section */}
        <div className="shrink-0 border-t border-[#EEEEF4] p-5">
          <div className="mb-4 rounded-xl bg-[#F8F8FC] p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAE7FF] text-sm font-bold text-[#6255E7]">
                {user?.full_name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-[#24243A]">
                  {user?.full_name || "User"}
                </p>

                <p className="mt-1 truncate text-[10px] text-[#9998A8]">
                  {user?.email || ""}
                </p>
              </div>

              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-[#898797] transition hover:bg-red-50 hover:text-red-600"
          >
            <span>Log out</span>
            <span className="text-sm">↗</span>
          </button>

          <div className="mt-5 border-t border-[#EEEEF4] pt-4">
            <p className="text-center text-[9px] font-semibold tracking-[0.15em] text-[#AAA9B7]">
              EXEDU
            </p>
            <p className="mt-1 text-center text-[10px] text-[#AAA9B7]">
              Build your future.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
