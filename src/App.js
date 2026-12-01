import './App.css';
import './styles/dashboard.css';
import { AppNavigation, NavigationProvider, routes, useCurrentPath, useNavigate } from "./navigation";
import Dashboard from "./pages/Dashboard";
import GalaxyExplorer from "./pages/GalaxyExplorer";
import SpacecraftControl from "./pages/SpacecraftControl";
import MissionCenter from "./pages/MissionCenter";
import DiscoveryResearch from "./pages/DiscoveryResearch";
import Communications from "./pages/Communications";
import AnalyticsReports from "./pages/AnalyticsReports";
import SettingsProfile from "./pages/SettingsProfile";

const pages = {
    dashboard: Dashboard,
    galaxy: GalaxyExplorer,
    spacecraft: SpacecraftControl,
    missions: MissionCenter,
    research: DiscoveryResearch,
    communications: Communications,
    analytics: AnalyticsReports,
    settings: SettingsProfile,
};

function App() {
    return (
        <NavigationProvider>
            <RoutedApp />
        </NavigationProvider>
    );
}

function RoutedApp() {
    const path = useCurrentPath();
    const navigate = useNavigate();
    const matchedRoute = routes.find((item) => item.path === path);
    const route = matchedRoute || routes[0];
    const Page = pages[route.component];

    return (
        <div className="nexus-app-shell">
            <AppNavigation />
            {matchedRoute ? <Page /> : (
                <main className="nexus-not-found">
                    <h1>Route not found</h1>
                    <p>This NEXUS page does not exist.</p>
                    <button onClick={() => navigate("/")}>Return to overview</button>
                </main>
            )}
        </div>
    );
}

export default App;
