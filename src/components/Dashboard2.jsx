import { useState, useEffect } from "react";
import axios from "axios";
import Table from "./Table";

const api = axios.create({
  baseURL: "http://localhost:3001/api",
  withCredentials: true,
});

const SECTIONS = {
  delegates: {
    label: "Delegates",
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    columns: [
      { key: "first_name", label: "First Name" },
      { key: "last_name", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "mobile", label: "Mobile" },
      { key: "job_title", label: "Job Title" },
      { key: "company", label: "Company" },
    ],
  },
  sponsors: {
    label: "Sponsors",
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    columns: [
      { key: "first_name", label: "First Name" },
      { key: "last_name", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "mobile", label: "Mobile" },
      { key: "job_title", label: "Job Title" },
      { key: "company", label: "Company" },
      { key: "interests", label: "Interests" },
    ],
  },
  agenda: {
    label: "Agenda",
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    columns: [
      { key: "first_name", label: "First Name" },
      { key: "last_name", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "mobile", label: "Mobile" },
      { key: "job_title", label: "Job Title" },
      { key: "company", label: "Company" },
    ],
  },
};

function StatusBadge({ count }) {
  return (
    <span className="ml-auto flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-gray-700/80 text-gray-400 text-[10px] font-semibold tabular-nums">
      {count}
    </span>
  );
}

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("delegates");
  const [dashboardData, setDashboardData] = useState({
    delegates: [],
    sponsors: [],
    agenda: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const { data } = await api.get("/dashboard");
        if (data?.status === "success" && data?.data) {
          setDashboardData(data.data);
        }
      } catch (err) {
        setError(
          err?.response?.data?.message ||
            "Failed to load dashboard data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await api.post("/logout");
    } catch (_) {
      // proceed regardless
    } finally {
      window.location.href = "/login";
    }
  };

  const section = SECTIONS[activeSection];
  const currentData = dashboardData[activeSection] ?? [];

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden font-sans">
      {/* ── Sidebar ── */}
      <aside
        className={`
          relative flex flex-col h-full bg-gray-900 border-r border-gray-800/60
          transition-all duration-300 ease-in-out shrink-0
          ${sidebarCollapsed ? "w-[68px]" : "w-[230px]"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-800/60 h-[65px]">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 shadow-lg shadow-blue-500/20 shrink-0">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          {!sidebarCollapsed && (
            <span className="text-sm font-bold text-white tracking-tight truncate">
              AdminPortal
            </span>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarCollapsed((v) => !v)}
          className="absolute -right-3 top-[76px] z-10 flex items-center justify-center w-6 h-6 rounded-full bg-gray-800 border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-200 shadow-md"
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg
            className={`w-3 h-3 transition-transform duration-300 ${sidebarCollapsed ? "rotate-180" : ""}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Nav label */}
        {!sidebarCollapsed && (
          <p className="px-4 pt-5 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-600">
            Navigation
          </p>
        )}

        {/* Nav items */}
        <nav className="flex flex-col gap-1 px-2 pt-2 flex-1">
          {Object.entries(SECTIONS).map(([key, { label, icon }]) => {
            const isActive = activeSection === key;
            const count = dashboardData[key]?.length ?? 0;
            return (
              <button
                key={key}
                onClick={() => setActiveSection(key)}
                title={sidebarCollapsed ? label : undefined}
                className={`
                  relative flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 group
                  ${isActive
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-inner shadow-blue-500/10"
                    : "text-gray-400 hover:bg-gray-800/70 hover:text-gray-200 border border-transparent"
                  }
                `}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-blue-400 rounded-full -ml-px" />
                )}

                <span className={`shrink-0 ${isActive ? "text-blue-400" : "text-gray-500 group-hover:text-gray-300"} transition-colors`}>
                  {icon}
                </span>

                {!sidebarCollapsed && (
                  <>
                    <span className="truncate">{label}</span>
                    {!loading && <StatusBadge count={count} />}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-2 pb-4 border-t border-gray-800/60 pt-3">
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            title={sidebarCollapsed ? "Logout" : undefined}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium
              text-gray-500 hover:bg-red-500/10 hover:text-red-400 border border-transparent
              hover:border-red-500/20 transition-all duration-200 group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loggingOut ? (
              <svg className="w-4 h-4 animate-spin shrink-0" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 shrink-0 transition-colors group-hover:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            )}
            {!sidebarCollapsed && (
              <span>{loggingOut ? "Signing out…" : "Logout"}</span>
            )}
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex flex-col flex-1 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between px-7 h-[65px] bg-gray-900/50 border-b border-gray-800/60 shrink-0 backdrop-blur-sm">
          <div className="flex flex-col">
            <h1 className="text-base font-semibold text-white leading-tight">
              {section.label}
            </h1>
            <p className="text-xs text-gray-500">
              {loading ? "Loading…" : `${currentData.length} record${currentData.length !== 1 ? "s" : ""}`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Live indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-medium text-emerald-400">Live</span>
            </div>

            {/* Avatar placeholder */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-violet-500/20 cursor-pointer select-none">
              A
            </div>
          </div>
        </header>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">

          {/* Stats row */}
          {!loading && !error && (
            <div className="grid grid-cols-3 gap-4 mb-7">
              {Object.entries(SECTIONS).map(([key, { label, icon }]) => (
                <button
                  key={key}
                  onClick={() => setActiveSection(key)}
                  className={`
                    flex items-center gap-4 p-4 rounded-xl border text-left
                    transition-all duration-200
                    ${activeSection === key
                      ? "bg-blue-600/10 border-blue-500/40 shadow-lg shadow-blue-500/10"
                      : "bg-gray-800/50 border-gray-700/50 hover:bg-gray-800 hover:border-gray-600/60"
                    }
                  `}
                >
                  <div className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0
                    ${activeSection === key ? "bg-blue-600/20 text-blue-400" : "bg-gray-700/60 text-gray-400"}`}>
                    {icon}
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-500 font-medium uppercase tracking-wide">{label}</p>
                    <p className={`text-xl font-bold tabular-nums ${activeSection === key ? "text-blue-300" : "text-white"}`}>
                      {(dashboardData[key] ?? []).length}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Table card */}
          <div className="bg-gray-800/40 rounded-2xl border border-gray-700/50 overflow-hidden shadow-xl">
            {/* Card header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700/40">
              <div className="flex items-center gap-2.5">
                <span className="text-blue-400">{section.icon}</span>
                <h2 className="text-sm font-semibold text-gray-200">{section.label}</h2>
              </div>
              {!loading && (
                <span className="text-xs text-gray-500 bg-gray-700/40 px-2.5 py-1 rounded-full border border-gray-700/50">
                  {currentData.length} total
                </span>
              )}
            </div>

            {/* Body */}
            <div className="p-5">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                  <div className="relative w-10 h-10">
                    <div className="absolute inset-0 rounded-full border-2 border-gray-700" />
                    <div className="absolute inset-0 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
                  </div>
                  <p className="text-sm text-gray-500">Fetching data…</p>
                </div>
              ) : error ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20">
                    <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-red-400">Error loading data</p>
                    <p className="text-xs text-gray-500 mt-1">{error}</p>
                  </div>
                  <button
                    onClick={() => window.location.reload()}
                    className="mt-1 px-4 py-1.5 text-xs font-medium bg-gray-700 hover:bg-gray-600 border border-gray-600 hover:border-gray-500 rounded-lg text-gray-300 hover:text-white transition-all duration-200"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <Table data={currentData} columns={section.columns} />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}