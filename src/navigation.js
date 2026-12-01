import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  Activity,
  ChartNoAxesCombined,
  LayoutDashboard,
  Orbit,
  Radio,
  Rocket,
  Settings,
  Target,
  Telescope,
} from "lucide-react";

const NavigationContext = createContext({ path: "/", navigate: () => {} });

export const routes = [
  { path: "/", label: "Overview", icon: LayoutDashboard, component: "dashboard" },
  { path: "/galaxy-explorer", label: "Galaxy Explorer", icon: Orbit, component: "galaxy" },
  { path: "/spacecraft", label: "Spacecraft", icon: Rocket, component: "spacecraft" },
  { path: "/missions", label: "Mission Center", icon: Target, component: "missions" },
  { path: "/research", label: "Discovery & Research", icon: Telescope, component: "research" },
  { path: "/communications", label: "Communications", icon: Radio, component: "communications" },
  { path: "/analytics", label: "Analytics & Reports", icon: ChartNoAxesCombined, component: "analytics" },
  { path: "/settings", label: "Settings & Profile", icon: Settings, component: "settings" },
];

export function useNavigate() {
  return useContext(NavigationContext).navigate;
}

export function useCurrentPath() {
  return useContext(NavigationContext).path;
}

export function NavigationProvider({ children }) {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useMemo(() => (destination) => {
    const nextPath = routes.some((route) => route.path === destination) ? destination : "/";
    if (window.location.pathname !== nextPath) window.history.pushState({}, "", nextPath);
    setPath(nextPath);
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);
  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export function AppNavigation() {
  const { path, navigate } = useContext(NavigationContext);
  return (
    <nav className="nexus-navigation" aria-label="NEXUS pages">
      <a className="nexus-navigation-brand" href="/" onClick={(event) => { event.preventDefault(); navigate("/"); }}>
        <Activity size={17} /> <span>NEXUS</span>
      </a>
      <div className="nexus-navigation-links">
        {routes.map(({ path: routePath, label, icon: Icon }) => (
          <a
            key={routePath}
            href={routePath}
            className={path === routePath ? "active" : ""}
            aria-current={path === routePath ? "page" : undefined}
            onClick={(event) => { event.preventDefault(); navigate(routePath); }}
          >
            <Icon size={14} /> <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
