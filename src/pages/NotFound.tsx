import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center px-4">
      <div className="text-center max-w-lg mx-auto animate-fade-in-up">
        {/* Floating elements background */}
        <div className="absolute inset-0 overflow-hidden -z-10">
          <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-accent/10 rounded-full animate-bounce-gentle"></div>
        </div>
        
        <div className="mb-8 animate-scale-in">
          <div className="text-8xl font-bold text-primary/20 mb-4 animate-bounce-gentle">404</div>
          <Search className="h-16 w-16 text-primary/40 mx-auto animate-float" />
        </div>
        
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Oops! Page Not Found
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          The page you're looking for seems to have wandered off. Let's get you back to exploring your financial future.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <Button asChild size="lg" className="hover-lift pulse-glow">
            <Link to="/">
              <Home className="mr-2 h-5 w-5" />
              Go Home
            </Link>
          </Button>
          
          <Button asChild variant="outline" size="lg" className="hover-lift glass-card">
            <Link to="/advisors">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back to Advisors
            </Link>
          </Button>
        </div>
        
        <div className="mt-12 p-6 glass-card rounded-lg animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <p className="text-sm text-muted-foreground">
            Need help? Our AI assistant is always ready to guide you back on track.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
