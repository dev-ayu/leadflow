"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Megaphone,
  Users,
  Plug,
  Settings,
  History,
  Bot,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/campaigns", icon: Megaphone, label: "Campaigns" },
  { href: "/dashboard/leads", icon: Users, label: "Leads" },
  { href: "/dashboard/integrations", icon: Plug, label: "Integrations" },
  { href: "/dashboard/settings", icon: Settings, label: "Settings" },
  { href: "/dashboard/changelog", icon: History, label: "Changelog" },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 1024) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full z-20 hidden md:flex flex-col border-r bg-background/50 backdrop-blur-xl transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      <div className={cn("flex h-20 items-center border-b", isCollapsed ? "justify-center px-2" : "justify-between px-6")}>
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
          <Bot className="h-7 w-7 text-primary" />
          <span className={cn("transition-opacity whitespace-nowrap", isCollapsed ? "opacity-0 w-0" : "opacity-100")}>LeadFlow</span>
        </Link>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-4 rounded-lg px-4 py-2.5 text-muted-foreground transition-colors hover:text-foreground hover:bg-muted/50",
              pathname === item.href && "bg-primary/20 text-primary font-semibold",
              isCollapsed && "justify-center"
            )}
            title={isCollapsed ? item.label : undefined}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            <span className={cn(isCollapsed ? "hidden" : "block")}>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 hidden lg:block">
        <Button
          variant="secondary"
          size="icon"
          className="rounded-full h-8 w-8 border-2"
          onClick={toggleSidebar}
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
    </aside>
  );
}
