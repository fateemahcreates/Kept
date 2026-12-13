
import { NavLink, Outlet } from "react-router-dom";
import {
  Archive,
  ChevronRight,
  Home,

  Settings,
} from "lucide-react";

const navigation = [
  {
    label: "Home",
    path: "/studio",
    icon: Home,
  },
  {
    label: "My Capsules",
    path: "/studio/capsules",
    icon: Archive,
  },
  {
    label: "Settings",
    path: "/studio/settings",
    icon: Settings,
  },
];

export default function StudioLayout() {
  return (
    <div className="studio-shell">
      <aside className="studio-sidebar">
        <div className="studio-brand">
          <span className="studio-brand-mark">K</span>

          <div>
            <span className="studio-brand-name">KEPT</span>
            <span className="studio-brand-caption">Studio</span>
          </div>
        </div>

        <nav className="studio-navigation" aria-label="Studio navigation">
          <p className="studio-nav-label">Your studio</p>

          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/studio"}
              className={({ isActive }) =>
                `studio-nav-item ${isActive ? "is-active" : ""}`
              }
            >
              <Icon size={17} strokeWidth={1.6} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="studio-sidebar-bottom">
          <div className="studio-note">
            <span className="studio-note-line">
              The things worth
            </span>
            <span className="studio-note-line studio-note-script">
              keeping.
            </span>
          </div>

          <div className="studio-profile">
            <div className="studio-profile-avatar">K</div>

            <div className="studio-profile-copy">
              <strong>Your account</strong>
              <span>Creator</span>
            </div>

            <ChevronRight size={15} />
          </div>
        </div>
      </aside>

      <main className="studio-main">
        <Outlet />
      </main>
    </div>
  );
}