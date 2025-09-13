
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { LogOut, User } from "lucide-react";

const AuthButton = () => {
  const { user, signOut, loading } = useAuth();

  if (loading) {
    return <div className="w-8 h-8 animate-pulse bg-muted rounded-full"></div>;
  }

  if (user) {
    return (
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 text-sm">
          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <span className="hidden sm:inline text-foreground">{user.email}</span>
        </div>
        <Button
          onClick={signOut}
          variant="outline"
          size="sm"
          className="flex items-center space-x-2 border-border/50 hover:bg-accent"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Sign Out</span>
        </Button>
      </div>
    );
  }

  return (
    <Button
      onClick={() => window.location.href = '/auth'}
      className="clinic-button-primary shadow-dark-glow hover:shadow-dark-glow-lg"
    >
      Sign In
    </Button>
  );
};

export default AuthButton;
