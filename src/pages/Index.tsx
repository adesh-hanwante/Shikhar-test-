import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import FeatureCard from '@/components/FeatureCard';
import { 
  TrendingUp, 
  Shield, 
  Users, 
  Bot, 
  CheckCircle, 
  ArrowRight,
  Star,
  DollarSign
} from 'lucide-react';

const Index = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: Bot,
      title: "AI-Powered Assistant",
      description: "Get instant answers to financial questions and personalized advice using advanced AI technology."
    },
    {
      icon: Shield,
      title: "SEBI Certified Advisors",
      description: "Connect with verified financial experts who are registered with SEBI for professional guidance."
    },
    {
      icon: Users,
      title: "Flexible Pricing",
      description: "Affordable rates tailored for students and business owners with transparent fee structure."
    },
    {
      icon: TrendingUp,
      title: "Track Your Progress",
      description: "Monitor your financial journey with comprehensive dashboards and progress tracking tools."
    }
  ];

  const benefits = [
    "First 30 minutes of consultation absolutely free",
    "Personalized financial planning strategies",
    "Access to educational resources and articles",
    "Secure chat system with your advisor",
    "Mobile-friendly platform for on-the-go access"
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/5 py-20 overflow-hidden">
        {/* Floating elements background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-accent/10 rounded-full animate-bounce-gentle"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-primary/5 rounded-full animate-float"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your Financial Future Starts with 
              <span className="text-primary block mt-2 animate-fade-in-up">Smart Advice</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Combine the power of AI with expert human guidance to make informed financial decisions. 
              Get personalized advice, track your progress, and achieve your financial goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {user ? (
                <Button asChild size="lg" className="text-lg px-8 py-3 hover-lift pulse-glow">
                  <Link to="/dashboard">
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button asChild size="lg" className="text-lg px-8 py-3 hover-lift pulse-glow">
                    <Link to="/auth">
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-lg px-8 py-3 hover-lift glass-card">
                    <Link to="/auth">
                      Sign In
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Why Choose PactAdvisor?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge technology with human expertise to provide you with the best financial guidance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 stagger-animation">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Everything You Need for Financial Success
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-success flex-shrink-0" />
                    <span className="text-lg text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
              {!user && (
                <Button asChild size="lg" className="mt-8">
                  <Link to="/auth">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              )}
            </div>
            <div className="relative animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="gradient-border hover-lift">
                <Card className="p-8 border-0 bg-gradient-to-br from-primary/5 to-accent/5">
                  <div className="text-center">
                    <div className="flex justify-center gap-1 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-6 w-6 fill-primary text-primary animate-scale-in" style={{ animationDelay: `${star * 0.1}s` }} />
                      ))}
                    </div>
                    <blockquote className="text-lg text-foreground mb-4 italic">
                      "PactAdvisor transformed my financial planning. The AI assistant helped me understand 
                      complex investment concepts, and my advisor guided me to achieve my savings goals."
                    </blockquote>
                    <cite className="text-muted-foreground font-medium">
                      - Priya S., Software Engineer
                    </cite>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground">
              Affordable financial advice tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-2 hover-lift glass-card transition-all duration-300 animate-fade-in-up">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Students</CardTitle>
                <div className="text-3xl font-bold text-primary">₹500<span className="text-base text-muted-foreground">/session</span></div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span>First 30 minutes free</span>
                </div>
                <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span>AI assistant access</span>
                </div>
                <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span>Basic financial planning</span>
                </div>
                <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span>Educational resources</span>
                </div>
              </CardContent>
            </Card>

            <div className="gradient-border animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Card className="border-0 hover-lift pulse-glow transition-all duration-300">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Business Owners</CardTitle>
                  <div className="text-3xl font-bold text-primary">₹1,500<span className="text-base text-muted-foreground">/session</span></div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>First 30 minutes free</span>
                  </div>
                  <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>Advanced AI insights</span>
                  </div>
                  <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>Business financial planning</span>
                  </div>
                  <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>Tax optimization strategies</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="relative py-20 bg-primary text-primary-foreground overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-10 left-20 w-32 h-32 bg-primary-foreground/10 rounded-full animate-float"></div>
            <div className="absolute bottom-20 right-10 w-24 h-24 bg-primary-foreground/5 rounded-full animate-bounce-gentle"></div>
            <div className="absolute top-1/2 left-10 w-16 h-16 bg-primary-foreground/10 rounded-full animate-float"></div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 animate-fade-in-up">
              Ready to Take Control of Your Finances?
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Join thousands of users who have improved their financial health with PactAdvisor. 
              Start your journey today with a free consultation.
            </p>
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-3 hover-lift pulse-glow animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/auth">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-card border-t py-12 relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center animate-fade-in-up">
            <h3 className="text-2xl font-bold text-primary mb-4">PactAdvisor</h3>
            <p className="text-muted-foreground mb-4 max-w-md mx-auto">
              Your trusted partner for financial planning and investment guidance. 
              Empowering your financial future with AI and expert advice.
            </p>
            <div className="flex justify-center gap-4 mb-6">
              <div className="w-12 h-1 bg-primary/20 rounded-full"></div>
              <div className="w-8 h-1 bg-primary/40 rounded-full"></div>
              <div className="w-4 h-1 bg-primary rounded-full animate-pulse"></div>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 PactAdvisor. All rights reserved. | Building better financial futures together.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
