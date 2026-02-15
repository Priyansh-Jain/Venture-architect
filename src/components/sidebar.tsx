"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Store,
  Package,
  TrendingUp,
  MapPin,
  Zap,
  Database,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/stores", label: "Stores", icon: Store },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/trends", label: "Trends", icon: TrendingUp },
  { href: "/zones", label: "Zones", icon: MapPin },
];

export function Sidebar() {
  const pathname = usePathname();
  const [dbStatus, setDbStatus] = useState<{
    status: string;
    tables: number;
    records: Record<string, number>;
  } | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then(setDbStatus)
      .catch(() => setDbStatus(null));
  }, []);

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar">
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-sidebar-border px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <Zap className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-sidebar-foreground">
            DarkPulse
          </h1>
          <p className="text-[11px] leading-none text-muted-foreground">
            Dark Store Orchestrator
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="h-4.5 w-4.5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border px-5 py-3 space-y-2">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "h-2 w-2 rounded-full animate-pulse-dot",
              dbStatus?.status === "connected"
                ? "bg-pulse-green"
                : "bg-destructive"
            )}
          />
          <span className="text-xs text-muted-foreground">
            {dbStatus?.status === "connected"
              ? "Archestra MCP Connected"
              : "Connecting..."}
          </span>
        </div>
        {dbStatus?.status === "connected" && (
          <div className="flex items-center gap-1.5 pl-4">
            <Database className="h-3 w-3 text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">
              PostgreSQL &middot; {dbStatus.tables} tables &middot;{" "}
              {dbStatus.records?.zones ?? 0} zones
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
