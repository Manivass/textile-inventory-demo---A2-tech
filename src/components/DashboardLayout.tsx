import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Layers3,
  PackageCheck,
  PackageMinus,
  Users,
  ChartNoAxesCombined,
  Settings,
  ChevronDown,
  Menu,
  X,
  Search,
  Bell,
  Shirt,
  UserRound,
  LogOut,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Fabrics", path: "/fabrics", icon: Layers3 },
  { name: "Stock In", path: "/stock-in", icon: PackageCheck },
  { name: "Stock Out", path: "/stock-out", icon: PackageMinus },
  { name: "Reports", path: "/reports", icon: ChartNoAxesCombined },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-black">
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px]
        flex-col bg-[#091B40] px-4 py-6 text-white
        transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* LOGO */}
        <div className="mb-5 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div
              className="flex h-11 w-11 items-center justify-center
              rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600"
            >
              <Shirt size={27} />
            </div>

            <div>
              <h1 className="text-xl font-bold">Manivass-Demo</h1>
              <p className="text-xs text-slate-400">Textile Inventory</p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="btn btn-ghost btn-sm btn-square lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* MENU */}
        <nav className="flex flex-1 flex-col ">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 rounded-xl px-4 py-3
                  text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={21} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        {/* PROMO CARD */}
        <div
          className="relative mb-6 overflow-hidden rounded-2xl
          border border-white/10 bg-gradient-to-br
          from-blue-900 via-[#123C72] to-cyan-800 p-4"
        >
          <div className="relative z-10">
            <Layers3 size={25} className="mb-3 text-cyan-300" />

            <h3 className="text-base font-bold leading-snug">
              Smart Inventory.
              <br />
              Smart Business.
            </h3>

            <p className="mt-2 text-xs text-blue-200">
              Manage your textile business smarter.
            </p>

            <button
              className="btn btn-circle btn-sm mt-4 border-none
              bg-blue-500 text-white hover:bg-cyan-500"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <div
            className="absolute -bottom-8 -right-8 h-24 w-24
            rounded-full bg-cyan-300/20 blur-2xl"
          />
        </div>

        {/* USER PROFILE */}
        <div className="border-t border-white/15 pt-5">
          <button
            className="flex w-full items-center gap-3
            rounded-xl p-2 text-left hover:bg-white/10"
          >
            <div
              className="flex h-10 w-10 items-center justify-center
              rounded-full bg-orange-200 font-bold text-slate-800"
            >
              AK
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">Manivass</p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
          </button>
        </div>
      </aside>

      {/* MAIN SECTION */}
      <div className="min-h-screen lg:pl-[260px]">
        {/* NAVBAR */}
        <header
          className="navbar sticky top-0 z-30 h-[76px]
          border-b border-slate-200 bg-white px-4 sm:px-6 "
        >
          {/* LEFT */}
          <div className="navbar-start gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="btn btn-ghost btn-square lg:hidden"
            >
              <Menu size={23} className="text-slate-700" />
            </button>

            {/* <div>
              <h2 className="text-lg font-bold text-slate-800">
                Dashboard
              </h2>

              <p className="hidden text-xs text-slate-400 sm:block">
                TexMind / Dashboard
              </p>
            </div> */}
          </div>

          {/* CENTER SEARCH */}
          {/* <div className="navbar-center hidden md:flex">
            <label className="input input-bordered flex h-11
              w-64 items-center gap-3 rounded-xl
              border-slate-200 bg-slate-50 lg:w-80">

              <Search size={18} className="text-slate-400" />

              <input
                type="search"
                placeholder="Search anything..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="grow text-sm text-slate-800
                  placeholder:text-slate-400"
              />
            </label>
          </div> */}

          {/* RIGHT */}
          <div className="navbar-end gap-2 sm:gap-4">
            <button className="btn btn-ghost btn-circle md:hidden">
              <Search size={20} />
            </button>

            {/* NOTIFICATION */}
            <div className="dropdown dropdown-end">
              <button tabIndex={0} className="btn btn-ghost btn-circle">
                <div className="indicator">
                  <Bell size={21} className="text-slate-600" />
                  <span
                    className="badge badge-xs indicator-item
                    border-none bg-red-500"
                  />
                </div>
              </button>

              <div
                tabIndex={0}
                className="dropdown-content z-50 mt-3 w-64
                rounded-xl border border-slate-100
                bg-white p-4 shadow-xl"
              >
                <h3 className="font-semibold text-slate-800">Notifications</h3>

                <p className="mt-3 text-sm text-slate-500">
                  No new notifications.
                </p>
              </div>
            </div>

            <div className="hidden h-9 w-px bg-slate-200 sm:block" />

            {/* PROFILE */}
            <div className="dropdown dropdown-end ">
              <button
                tabIndex={0}
                className="btn btn-ghost h-auto min-h-0 gap-2 px-1 bg-slate-50"
              >
                <div className="avatar placeholder">
                  <div
                    className="w-10 rounded-full
                    bg-blue-100 text-blue-700"
                  >
                    <span className="font-bold">AK</span>
                  </div>
                </div>

                <div className="hidden text-left sm:block ">
                  <p className="text-sm font-semibold text-slate-800">
                    Manivass
                  </p>
                  <p className="text-xs text-slate-400">Administrator</p>
                </div>

                <ChevronDown
                  size={17}
                  className="hidden text-slate-600 sm:block "
                />
              </button>

              <ul
                tabIndex={0}
                className="dropdown-content menu z-50 mt-3 w-52
                rounded-xl border border-slate-100
                bg-white p-2 shadow-xl"
              >
                {/* <li>
                  <a>
                    <UserRound size={17} /> My Profile
                  </a>
                </li>

                <li>
                  <a>
                    <Settings size={17} /> Account Settings
                  </a>
                </li> */}

                <li>
                  <Link to={"/login"} className="text-red-500">
                    <LogOut size={17} /> Logout
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
