import { Link, useLocation } from "wouter";
import { Shield, History, Settings, Radar, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Scan History", icon: History, href: "/history" },
  { label: "Threat Intelligence", icon: Radar, href: "/intel" },
  { label: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 h-screen bg-card border-r border-border flex flex-col hidden md:flex sticky top-0">
      <div className="p-6 border-b border-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
          <Shield className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight">QR Guard</h1>
          <p className="text-xs text-muted-foreground">AI Phishing Defense</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {NAV_ITEMS.map((item) => (
          <Link key={item.href} href={item.href} className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
            location === item.href 
              ? "bg-primary/10 text-primary font-medium" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}>
            <item.icon className={cn(
              "w-5 h-5 transition-colors",
              location === item.href ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
            )} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="bg-secondary/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-green-500">System Operational</span>
          </div>
          <p className="text-xs text-muted-foreground">Engine v2.4.0 (Active)</p>
        </div>
      </div>
    </div>
  );
}
