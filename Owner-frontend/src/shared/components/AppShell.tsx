import { useState, useEffect, type PropsWithChildren } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../modules/auth/hooks/useAuth";
import { fetchMe } from "../../core/api";

type NavigationItem = {
  label: string;
  to: string;
  icon: string;
};

type AppShellProps = PropsWithChildren<{
  title: string;
  subtitle: string;
  navigation: NavigationItem[];
  ownerLocations?: { id: string; name: string; city?: string }[];
  totalManagers?: number;
  lowStockCount?: number;
}>;

export function AppShell({ title, subtitle, navigation, ownerLocations, totalManagers, lowStockCount = 0, children }: AppShellProps) {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isManager = user?.role === 'MANAGER';
  const isMonitorView = !isManager && (
    user?.mode === 'MONITOR' ||
    (totalManagers !== undefined && totalManagers > 0) ||
    ((ownerLocations?.length || 0) > 1)
  );

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Poll server to verify session validity
  useEffect(() => {
    if (!user) return;
    
    const intervalId = setInterval(() => {
      fetchMe().catch(() => {
        // The core/api.ts interceptor handles the 401 redirect automatically
      });
    }, 2000); // 2 seconds

    return () => clearInterval(intervalId);
  }, [user]);

  return (
    <div className="flex flex-col md:grid md:grid-cols-[274px_1fr] min-h-screen p-3 md:p-3 gap-3">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        sidebar fixed inset-y-0 left-0 z-50 w-[274px] transform transition-transform duration-200 ease-in-out bg-[var(--panel)] md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex justify-between items-center px-2 py-4">
          <div className="brand-block border-b-0 pb-0">
            <div className="brand-badge">SG</div>
            <div>
              <div className="brand-title">Salon Growth</div>
              <div className="brand-subtitle">{subtitle}</div>
            </div>
          </div>
          <button className="md:hidden p-2 text-gray-500" onClick={() => setIsSidebarOpen(false)}>
            ✕
          </button>
        </div>

        <nav className="nav-list overflow-y-auto">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="flex items-center gap-2">
                <span>{item.label}</span>
                {item.to === "/dashboard/inventory" && lowStockCount > 0 ? (
                  <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {lowStockCount}
                  </span>
                ) : null}
              </span>
            </NavLink>
          ))}
        </nav>

        <div className="profile-card">
          <div className="profile-avatar">{user?.name?.slice(0, 1) || "O"}</div>
          <div className="profile-meta">
            <strong>{user?.name || "Owner"}</strong>
            <span className="truncate w-40 text-xs">{user?.email || "Not signed in"}</span>
          </div>
        </div>
      </aside>

      <main className="workspace flex flex-col min-h-0 overflow-hidden">
        <header className="topbar flex flex-wrap gap-4 items-center justify-between p-4 md:p-7 border-b border-[var(--line)] bg-white/75">
          <div className="flex items-center gap-3">
            <button className="md:hidden text-2xl" onClick={toggleSidebar}>
              ☰
            </button>
            <div>
              <h1 className="text-xl md:text-3xl font-bold font-['Outfit']">{title}</h1>
              <p className="text-sm text-[var(--muted)] hidden sm:block">{user?.role === 'SUPER_ADMIN' ? "Super Admin Platform" : "Client Platform"}</p>
            </div>
          </div>

          <div className="topbar-actions flex flex-wrap items-center gap-2 md:gap-3">
            {isManager ? (
              <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-md border border-gray-200">
                Location: {user?.location || 'Assigned Location'}
              </span>
            ) : isMonitorView ? (
              <select className="text-sm font-semibold bg-white border border-[var(--line)] px-3 py-1.5 rounded-md outline-none cursor-pointer">
                <option value="all">All Locations</option>
                {ownerLocations?.map(b => (
                  <option key={b.id} value={b.id}>{b.city || b.name}</option>
                ))}
              </select>
            ) : (
              <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-md border border-gray-200">
                Location: {ownerLocations?.[0]?.city || ownerLocations?.[0]?.name || 'Business Location'}
              </span>
            )}
            <button className="ghost-button text-sm px-3 py-1.5 hidden sm:block" type="button" onClick={logout}>
              Sign out
            </button>
          </div>
        </header>

        <section className="workspace-content flex-1 overflow-auto p-4 md:p-6 flex flex-col gap-5">
          {children}
        </section>
      </main>
    </div>
  );
}
