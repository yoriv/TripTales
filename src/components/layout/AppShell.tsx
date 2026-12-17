import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { BottomNav } from "./BottomNav";

export function AppShell() {
  const location = useLocation();
  const isFeed = location.pathname === "/";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-frame">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <main id="main" className={`app-main${isFeed ? " app-main--feed" : ""}`}>
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
