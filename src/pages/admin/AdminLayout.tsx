import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  ExternalLink,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SmartImage } from "@/components/ui/SmartImage";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const links = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Products", to: "/admin/products", icon: Package },
  { label: "Enquiries", to: "/admin/enquiries", icon: Inbox },
  { label: "Site content", to: "/admin/content", icon: FileText },
  { label: "Media", to: "/admin/media", icon: Images },
];

function pageTitle(pathname: string) {
  if (pathname.match(/^\/admin\/products\/new/)) return "New product";
  if (pathname.match(/^\/admin\/products\/.+\/edit/)) return "Edit product";
  if (pathname.startsWith("/admin/products")) return "Products";
  if (pathname.startsWith("/admin/enquiries")) return "Enquiries";
  if (pathname.startsWith("/admin/content")) return "Site content";
  if (pathname.startsWith("/admin/media")) return "Media library";
  return "Overview";
}

export function AdminLayout() {
  const { user, loading, signOut, mode } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-950 text-white">
        <div className="flex flex-col items-center gap-4">
          <span className="h-8 w-8 animate-spin rounded-full border border-white/20 border-t-white" />
          <p className="text-[9px] uppercase tracking-[0.2em] text-white/40">
            Loading dashboard
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: { pathname: location.pathname } }}
      />
    );
  }

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  const sidebar = (
    <>
      <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-5">
        <Logo light to="/admin" />
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/60 lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto px-3 py-5">
        <p className="px-3 text-[8px] uppercase tracking-[0.22em] text-white/25">
          Dashboard
        </p>
        <nav className="mt-3 space-y-1" aria-label="Admin navigation">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2.5 text-[11px] font-medium transition",
                    isActive
                      ? "bg-white text-ink-950"
                      : "text-white/50 hover:bg-white/5 hover:text-white",
                  )
                }
              >
                <Icon className="h-4 w-4" strokeWidth={1.6} />
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <p className="mt-8 px-3 text-[8px] uppercase tracking-[0.22em] text-white/25">
          Website
        </p>
        <Link
          to="/"
          className="mt-3 flex items-center gap-3 px-3 py-2.5 text-[11px] font-medium text-white/50 transition hover:bg-white/5 hover:text-white"
        >
          <ExternalLink className="h-4 w-4" strokeWidth={1.6} />
          View live site
        </Link>

        <div className="mt-auto pt-8">
          <div className="border border-white/10 bg-white/[0.03] p-3.5">
            <div className="flex items-center gap-3">
              <SmartImage
                src="/images/denim-texture.jpg"
                alt=""
                className="h-9 w-9 object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium text-white/80">
                  {user.displayName}
                </p>
                <p className="truncate text-[9px] text-white/35">{user.email}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-[8px] uppercase tracking-[0.16em] text-white/25">
                {mode === "supabase" ? "Supabase live" : "Local demo"}
              </span>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.14em] text-white/40 transition hover:text-white"
              >
                <LogOut className="h-3 w-3" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#f4f2ed] text-ink-950">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[262px] flex-col bg-ink-950 text-white lg:flex">
        {sidebar}
      </aside>

      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          menuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-ink-950/60 transition-opacity",
            menuOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMenuOpen(false)}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 flex w-[286px] flex-col bg-ink-950 text-white transition-transform duration-300",
            menuOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          {sidebar}
        </aside>
      </div>

      <div className="lg:pl-[262px]">
        <header className="sticky top-0 z-30 border-b border-ink-950/10 bg-[#f4f2ed]/90 backdrop-blur-md">
          <div className="flex h-[68px] items-center justify-between gap-4 px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="flex h-9 w-9 items-center justify-center border border-ink-950/15 text-ink-950 lg:hidden"
                aria-label="Open admin menu"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div>
                <p className="text-[8px] uppercase tracking-[0.2em] text-ink-950/30">
                  Mercury Apparels
                </p>
                <h1 className="font-display text-base font-semibold uppercase tracking-[0.06em]">
                  {pageTitle(location.pathname)}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "hidden border px-2.5 py-1 text-[8px] uppercase tracking-[0.14em] sm:inline-flex",
                  mode === "supabase"
                    ? "border-emerald-600/20 bg-emerald-50 text-emerald-700"
                    : "border-copper-500/20 bg-copper-300/10 text-copper-500",
                )}
              >
                {mode === "supabase" ? "Live data" : "Demo data"}
              </span>
              <Link
                to="/"
                className="hidden items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-ink-950/40 transition hover:text-ink-950 sm:inline-flex"
              >
                View site
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </header>

        <main className="px-5 py-7 sm:px-8 sm:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
