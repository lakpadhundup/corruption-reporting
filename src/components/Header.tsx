import { Link, useLocation } from "react-router-dom";
import { Upload, Shield, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const Header = () => {
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "गृह", icon: Home },
    { to: "/submit", label: "रिपोर्ट", icon: Upload },
    { to: "/admin", label: "एडमिन", icon: Shield },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-3 md:px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 md:gap-3 group">
            <div className="flex flex-col">
              <span className="font-display text-base md:text-xl lg:text-2xl tracking-wider text-foreground group-hover:text-primary transition-colors leading-tight">
                भ्रष्टाचार खुलासा
              </span>
              <span className="text-[10px] md:text-xs text-muted-foreground hidden sm:block">
                BHARSTACHAR KHULASA
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  "flex items-center gap-1 md:gap-2 px-2 md:px-4 py-2 rounded-md font-medium transition-all duration-300 text-sm md:text-base",
                  location.pathname === to
                    ? "bg-primary text-primary-foreground glow-red-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
