import { Link } from "react-router-dom";
import { BookOpen, LogOut, LayoutDashboard, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  //   const { isAdmin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <BookOpen className="h-6 w-6 text-primary transition-transform group-hover:rotate-[-8deg]" />
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            The Open Library
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <>
            {/* <Button variant="ghost" size="sm" asChild>
              <Link to="/admin">
                <LayoutDashboard className="mr-1.5 h-4 w-4" />
                Dashboard
              </Link>
            </Button> */}
            <Link to="/login">
              <Button variant="ghost" size="sm">
                <LogIn className="mr-1.5 h-4 w-4" />
                Login
              </Button>
            </Link>
          </>
        </nav>
      </div>
    </header>
  );
}
