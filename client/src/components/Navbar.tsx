import { BookText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { Link } from "wouter";

interface NavbarProps {
  onCreateNew?: () => void;
  showCreateButton?: boolean;
}

export function Navbar({ onCreateNew, showCreateButton = true }: NavbarProps) {
  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/">
          <div className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-2 rounded-md cursor-pointer" data-testid="link-home">
            <BookText className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">BookCraft</span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {showCreateButton && onCreateNew && (
            <Button
              onClick={onCreateNew}
              data-testid="button-create-new"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create New Book
            </Button>
          )}
          {showCreateButton && (
            <Button
              variant="outline"
              onClick={handleLogout}
              data-testid="button-logout"
            >
              Sign Out
            </Button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
