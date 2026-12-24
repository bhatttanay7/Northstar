import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import SiteLayout from "./components/SiteLayout.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import { AboutPage, ContactPage, HomePage, ServicesPage, WorkPage } from "./pages/MarketingPages.jsx";

const PAGE_STORAGE_KEY = "northstar-pages";
const NAVIGATION_STORAGE_KEY = "northstar-page-placements";
const navigationAreas = ["navbar", "sidebar", "footer"];
const pages = [
  { key: "home", path: "/", label: "Home", end: true, element: <HomePage /> },
  { key: "studio", path: "/studio", label: "Studio", element: <AboutPage /> },
  { key: "services", path: "/services", label: "Services", element: <ServicesPage /> },
  { key: "work", path: "/work", label: "Work", element: <WorkPage /> },
  { key: "contact", path: "/contact", label: "Contact", element: <ContactPage /> },
];
const DEFAULT_PAGE_PLACEMENTS = Object.fromEntries(
  pages.map(({ key }) => [key, Object.fromEntries(navigationAreas.map((area) => [area, true]))]),
);

function readPagePlacements() {
  try {
    const savedPlacements = JSON.parse(localStorage.getItem(NAVIGATION_STORAGE_KEY) || "null");
    const savedPageSettings = JSON.parse(localStorage.getItem(PAGE_STORAGE_KEY) || "null");
    return Object.fromEntries(pages.map(({ key }) => [
      key,
      Object.fromEntries(navigationAreas.map((area) => {
        const savedAreaValue = savedPlacements?.[key]?.[area];
        const legacyValue = savedPageSettings?.[key];
        return [area, typeof savedAreaValue === "boolean"
          ? savedAreaValue
          : typeof legacyValue === "boolean"
            ? legacyValue
            : DEFAULT_PAGE_PLACEMENTS[key][area]];
      })),
    ]));
  } catch {
    return DEFAULT_PAGE_PLACEMENTS;
  }
}

function LoginRoute() {
  const { session } = useAuth();
  return session?.token ? <Navigate to="/" replace /> : <LoginPage />;
}

export default function App() {
  const [pagePlacements, setPagePlacements] = useState(readPagePlacements);
  const [pageSettingsError, setPageSettingsError] = useState("");

  function togglePage(key, area) {
    const next = {
      ...pagePlacements,
      [key]: { ...pagePlacements[key], [area]: !pagePlacements[key][area] },
    };
    setPagePlacements(next);
    try {
      localStorage.setItem(NAVIGATION_STORAGE_KEY, JSON.stringify(next));
      setPageSettingsError("");
    } catch {
      setPageSettingsError("Your navigation settings could not be saved in this browser.");
    }
  }

  return (
    <Routes>
      <Route element={<SiteLayout pagePlacements={pagePlacements} pages={pages} onTogglePage={togglePage} pageSettingsError={pageSettingsError} />}>
        {pages.map(({ key, path, element }) => (
          <Route
            key={key}
            path={path === "/" ? undefined : path.slice(1)}
            index={path === "/"}
            element={element}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
      <Route path="/login" element={<LoginRoute />} />
    </Routes>
  );
}
