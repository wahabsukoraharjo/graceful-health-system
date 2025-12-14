import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  CalendarClock,
  BedDouble,
  Stethoscope,
  Siren,
  Hospital,
  Pill,
  FlaskConical,
  UtensilsCrossed,
  CreditCard,
  Shield,
  Package,
  UserCog,
  Link2,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  children?: Omit<NavItem, "children">[];
}

const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Front Office",
    href: "/front-office",
    icon: UserPlus,
    children: [
      { title: "Pendaftaran", href: "/pendaftaran", icon: UserPlus },
      { title: "Antrean", href: "/antrean", icon: CalendarClock, badge: "Live" },
      { title: "Ketersediaan Kamar", href: "/kamar", icon: BedDouble },
    ],
  },
  {
    title: "Pelayanan Medis",
    href: "/medis",
    icon: Stethoscope,
    children: [
      { title: "Rawat Jalan", href: "/rawat-jalan", icon: Stethoscope },
      { title: "IGD", href: "/igd", icon: Siren, badge: "Urgent" },
      { title: "Rawat Inap", href: "/rawat-inap", icon: Hospital },
    ],
  },
  {
    title: "Penunjang Medis",
    href: "/penunjang",
    icon: FlaskConical,
    children: [
      { title: "Farmasi", href: "/farmasi", icon: Pill },
      { title: "Laboratorium", href: "/laboratorium", icon: FlaskConical },
      { title: "Gizi", href: "/gizi", icon: UtensilsCrossed },
    ],
  },
  {
    title: "Back Office",
    href: "/back-office",
    icon: CreditCard,
    children: [
      { title: "Billing & Kasir", href: "/billing", icon: CreditCard },
      { title: "Klaim Asuransi", href: "/klaim", icon: Shield },
      { title: "Inventory", href: "/inventory", icon: Package },
      { title: "SDM", href: "/sdm", icon: UserCog },
    ],
  },
  {
    title: "Integrasi",
    href: "/integrasi",
    icon: Link2,
    children: [
      { title: "BPJS Kesehatan", href: "/bpjs", icon: Shield },
      { title: "SatuSehat", href: "/satusehat", icon: Activity },
    ],
  },
];

interface SidebarItemProps {
  item: NavItem;
  isCollapsed: boolean;
}

function SidebarItem({ item, isCollapsed }: SidebarItemProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(
    item.children?.some((child) => location.pathname === child.href) || false
  );
  const hasChildren = item.children && item.children.length > 0;
  const isActive = location.pathname === item.href;
  const isChildActive = item.children?.some(
    (child) => location.pathname === child.href
  );

  if (hasChildren) {
    return (
      <div className="space-y-1">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
            isChildActive
              ? "bg-sidebar-primary/10 text-sidebar-primary"
              : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
          )}
        >
          <item.icon className="h-5 w-5 shrink-0" />
          {!isCollapsed && (
            <>
              <span className="flex-1 text-left">{item.title}</span>
              {isOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </>
          )}
        </button>
        {!isCollapsed && isOpen && (
          <div className="ml-4 space-y-1 border-l border-sidebar-border pl-3">
            {item.children.map((child) => (
              <NavLink
                key={child.href}
                to={child.href}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )
                }
              >
                <child.icon className="h-4 w-4 shrink-0" />
                <span>{child.title}</span>
                {child.badge && (
                  <span
                    className={cn(
                      "ml-auto rounded-full px-2 py-0.5 text-xs font-medium",
                      child.badge === "Live"
                        ? "bg-success/20 text-success"
                        : child.badge === "Urgent"
                        ? "bg-critical/20 text-critical"
                        : "bg-sidebar-accent text-sidebar-foreground"
                    )}
                  >
                    {child.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <NavLink
      to={item.href}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
          isActive
            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
        )
      }
    >
      <item.icon className="h-5 w-5 shrink-0" />
      {!isCollapsed && <span>{item.title}</span>}
    </NavLink>
  );
}

export function AppSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed left-4 top-4 z-50 lg:hidden"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen bg-sidebar transition-all duration-300",
          isCollapsed ? "w-[72px]" : "w-[280px]",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        style={{ background: "var(--gradient-sidebar)" }}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            {!isCollapsed && (
              <div className="animate-fade-in">
                <h1 className="text-lg font-bold text-sidebar-foreground">
                  SIMRS
                </h1>
                <p className="text-xs text-sidebar-foreground/60">
                  Hospital Management
                </p>
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="hidden text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground lg:flex"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItems.map((item) => (
            <SidebarItem key={item.href} item={item} isCollapsed={isCollapsed} />
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-sidebar-accent flex items-center justify-center">
              <Users className="h-5 w-5 text-sidebar-foreground" />
            </div>
            {!isCollapsed && (
              <div className="animate-fade-in">
                <p className="text-sm font-medium text-sidebar-foreground">
                  Dr. Admin
                </p>
                <p className="text-xs text-sidebar-foreground/60">Administrator</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
