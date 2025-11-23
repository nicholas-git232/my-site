import { Button } from "@/components/ui/button";
import { BookText } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background/80 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8 text-center">
        <div className="space-y-4">
          <div className="flex justify-center">
            <BookText className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl font-bold tracking-tight">BookCraft</h1>
          <p className="text-xl text-secondary-foreground">
            Create and read beautiful digital books with unlimited pages and creative tools.
          </p>
        </div>

        <div className="space-y-3 max-w-sm mx-auto">
          <Button 
            onClick={handleLogin}
            size="lg"
            className="w-full"
            data-testid="button-login"
          >
            Sign In to Get Started
          </Button>
          <p className="text-sm text-tertiary-foreground">
            Create unlimited books, customize covers, and share your stories with the world.
          </p>
        </div>
      </div>
    </div>
  );
}
