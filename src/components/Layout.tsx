import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import ThemeToggle from '@/components/ThemeToggle';
import { 
  Home, 
  Search, 
  BookOpen, 
  MessageSquare, 
  Bot,
  Calendar,
  DollarSign,
  User,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const clientNavItems = [
    { href: '/dashboard', icon: Home, label: 'Dashboard' },
    { href: '/advisors', icon: Search, label: 'Find Advisors' },
    { href: '/ai-assistant', icon: Bot, label: 'AI Assistant' },
    { href: '/learn', icon: BookOpen, label: 'Learn' },
    { href: '/appointments', icon: Calendar, label: 'Appointments' },
  ];

  const advisorNavItems = [
    { href: '/advisor-dashboard', icon: Home, label: 'Dashboard' },
    { href: '/advisor-appointments', icon: Calendar, label: 'Appointments' },
    { href: '/advisor-chat', icon: MessageSquare, label: 'Messages' },
    { href: '/advisor-earnings', icon: DollarSign, label: 'Earnings' },
  ];

  // Check user type from profile (would need to fetch this)
  const isAdvisor = false; // TODO: Get from user profile
  const navItems = isAdvisor ? advisorNavItems : clientNavItems;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background">
      {user && (
        <>
          {/* Desktop Sidebar */}
          <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
            <div className="flex min-h-0 flex-1 flex-col bg-card border-r">
              <div className="flex h-16 flex-shrink-0 items-center px-4 border-b">
                <h1 className="text-xl font-bold text-primary">PactAdvisor</h1>
              </div>
              <div className="flex flex-1 flex-col overflow-y-auto">
                <nav className="flex-1 space-y-1 px-2 py-4">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all hover-lift ${
                          isActive(item.href)
                            ? 'bg-accent text-accent-foreground'
                            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                        }`}
                      >
                        <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="flex flex-shrink-0 p-4 border-t">
                  <div className="flex items-center w-full">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground truncate">
                        {user.email}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <ThemeToggle />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={signOut}
                        className="hover-lift"
                      >
                        <LogOut className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          <div className="lg:hidden">
            <div className="flex items-center justify-between h-16 px-4 border-b bg-card/80 backdrop-blur-sm">
              <h1 className="text-xl font-bold text-primary">PactAdvisor</h1>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="hover-lift"
                >
                  {mobileMenuOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </Button>
              </div>
            </div>

            {mobileMenuOpen && (
              <div className="glass-card border-b animate-slide-in">
                <nav className="px-2 py-4 space-y-1">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all hover-lift animate-fade-in ${
                          isActive(item.href)
                            ? 'bg-accent text-accent-foreground'
                            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                        }`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                        {item.label}
                      </Link>
                    );
                  })}
                  <Button
                    variant="ghost"
                    onClick={signOut}
                    className="w-full justify-start mt-4 hover-lift animate-fade-in"
                    style={{ animationDelay: `${navItems.length * 0.1}s` }}
                  >
                    <LogOut className="mr-3 h-4 w-4" />
                    Sign Out
                  </Button>
                </nav>
              </div>
            )}
          </div>
        </>
      )}

      {/* Main content */}
      <div className={user ? "lg:pl-64" : ""}>
        <main className="flex-1 pb-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;