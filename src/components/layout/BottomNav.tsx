import { NavLink } from "react-router-dom";
import { copy } from "../../data/copy";
import { Icon, type IconName } from "../ui/Icon";

interface Tab {
  to: string;
  label: string;
  icon: IconName;
  end?: boolean;
  primary?: boolean;
}

const TABS: Tab[] = [
  { to: "/", label: copy.nav.feed, icon: "home", end: true },
  { to: "/explore", label: copy.nav.explore, icon: "compass" },
  { to: "/share", label: copy.nav.share, icon: "plus", primary: true },
  { to: "/profile", label: copy.nav.profile, icon: "user" },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      <div className="bottom-nav__inner">
        {TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `nav-tab${tab.primary ? " nav-tab--primary" : ""}${isActive ? " is-active" : ""}`
            }
          >
            {tab.primary ? (
              <span className="nav-tab__fab">
                <Icon name={tab.icon} size={26} strokeWidth={2.6} />
              </span>
            ) : (
              <span className="nav-tab__icon">
                <Icon name={tab.icon} size={22} strokeWidth={2} />
              </span>
            )}
            <span className="nav-tab__label">{tab.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
