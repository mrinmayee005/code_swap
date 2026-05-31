import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Skill Browser", path: "/browse" },
  { label: "Requests", path: "/requests" },
  { label: "Coding Room", path: "/room" },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  // ✅ Removed "/" so navbar shows on home page
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        
        {/* ✅ LEFT SIDE EMPTY (Logo Removed) */}
        <div></div>

        {/* ✅ NAV ITEMS */}
        {!isAuthPage && user && (
          <>
            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* ✅ USER PROFILE */}
            <div className="hidden items-center gap-3 md:flex">
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <img
                  src={user.avatar}
                  alt="avatar"
                  className="h-7 w-7 rounded-full border border-border"
                />
                <span>{user.name.split(" ")[0]}</span>
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-destructive"
              >
                Logout
              </button>
            </div>

            {/* ✅ MOBILE MENU BUTTON */}
            <button
              className="md:hidden text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </>
        )}

        {/* ✅ LOGIN / SIGNUP */}
        {(isAuthPage || !user) && (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>

      {/* ✅ MOBILE MENU */}
      {mobileOpen && !isAuthPage && user && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-md px-3 py-2 text-sm font-medium ${
                location.pathname === item.path
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="mt-2 block w-full rounded-md px-3 py-2 text-left text-sm font-medium text-muted-foreground hover:text-destructive"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}