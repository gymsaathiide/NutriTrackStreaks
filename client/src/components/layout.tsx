import { Link, useLocation } from "wouter";
import { Home, BookOpen, ScanLine, BarChart2, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: BookOpen, label: "Meals", path: "/meals" },
    { icon: ScanLine, label: "Scan", path: "/scan" },
    { icon: BarChart2, label: "Tracker", path: "/tracker" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-20 md:pb-0 md:pl-20">
      <main className="max-w-md mx-auto md:max-w-5xl px-4 pt-6 md:pt-10">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 md:hidden pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <a className="flex flex-col items-center justify-center w-full h-full gap-1">
                  <div
                    className={cn(
                      "p-1.5 rounded-full transition-colors duration-300",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-primary/70"
                    )}
                  >
                    <item.icon
                      size={24}
                      strokeWidth={isActive ? 2.5 : 2}
                      className="transition-transform duration-300 active:scale-90"
                    />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-medium transition-colors",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </span>
                </a>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop Side Nav (Hidden on Mobile) */}
      <nav className="hidden md:flex fixed top-0 left-0 bottom-0 w-20 flex-col items-center py-8 bg-card border-r border-border z-50">
        <div className="mb-8">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">
            N
          </div>
        </div>
        <div className="flex flex-col gap-6 w-full">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <a className="flex flex-col items-center justify-center w-full gap-1 group">
                  <div
                    className={cn(
                      "p-3 rounded-xl transition-all duration-300 relative",
                      isActive
                        ? "bg-primary text-white shadow-lg shadow-primary/30"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    <item.icon size={24} strokeWidth={2} />
                    {isActive && (
                      <div className="absolute right-0 top-0 -mr-1 -mt-1 w-3 h-3 bg-accent rounded-full border-2 border-card" />
                    )}
                  </div>
                  <span className="text-[10px] font-medium text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity absolute left-16 bg-foreground text-background px-2 py-1 rounded-md whitespace-nowrap pointer-events-none">
                    {item.label}
                  </span>
                </a>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
