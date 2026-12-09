import { useEffect, useState } from "react";

import ErrorScreen from "./components/ErrorScreen.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import ExperiencePage from "./pages/ExperiencePage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import WorkPage from "./pages/WorkPage.jsx";
import { navigation, normalizePath } from "./routes.js";

const pageComponents = {
  "/": HomePage,
  "/about": AboutPage,
  "/work": WorkPage,
  "/experience": ExperiencePage,
  "/contact": ContactPage,
};

function App() {
  const [profile, setProfile] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/v1/portfolio/", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Portfolio data could not be loaded.");
        return response.json();
      })
      .then(setProfile)
      .catch((error) => {
        if (error.name !== "AbortError") {
          setLoadError("We couldn’t load the portfolio right now. Please refresh to try again.");
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    function syncFromHistory() {
      setCurrentPath(normalizePath(window.location.pathname));
    }

    window.addEventListener("popstate", syncFromHistory);
    return () => window.removeEventListener("popstate", syncFromHistory);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const pageLabel = navigation.find(({ path }) => path === currentPath)?.label;
    document.title = pageLabel
      ? `${pageLabel === "Home" ? "Portfolio" : pageLabel} | Fredrick Ogbodo`
      : "Page not found | Fredrick Ogbodo";
  }, [currentPath]);

  function navigateTo(event, path) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const nextPath = normalizePath(path);
    if (nextPath === currentPath) {
      window.scrollTo(0, 0);
      return;
    }

    window.history.pushState(null, "", nextPath);
    setCurrentPath(nextPath);
  }

  if (!profile && !loadError) return <LoadingScreen />;
  if (loadError) return <ErrorScreen message={loadError} />;

  const Page = pageComponents[currentPath] ?? NotFoundPage;

  return (
    <>
      <SiteHeader currentPath={currentPath} navigateTo={navigateTo} />
      <main className="route-content" key={currentPath}>
        <Page profile={profile} navigateTo={navigateTo} />
      </main>
      <SiteFooter navigateTo={navigateTo} />
    </>
  );
}

export default App;
