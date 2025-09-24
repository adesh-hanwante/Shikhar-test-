import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import BookingDialog from '@/components/BookingDialog';
import { 
  Search, 
  Star, 
  Clock, 
  DollarSign, 
  MapPin, 
  Filter,
  CheckCircle,
  Users,
  TrendingUp
} from 'lucide-react';

interface Advisor {
  id: string;
  bio: string;
  business_fee: number;
  student_fee: number;
  experience_years: number;
  is_verified: boolean;
  rating: number;
  sebi_registration: string;
  specializations: string[];
  total_reviews: number;
  profiles: {
    full_name: string;
    email: string;
  };
}

const Advisors = () => {
  const { toast } = useToast();
  const [advisors, setAdvisors] = useState<Advisor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [selectedAdvisor, setSelectedAdvisor] = useState<Advisor | null>(null);
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);

  useEffect(() => {
    fetchAdvisors();
  }, []);

  const fetchAdvisors = async () => {
    try {
      const { data, error } = await supabase
        .from('advisors')
        .select('*')
        .eq('is_verified', true);

      if (error) throw error;

      // Fetch profiles separately and join manually
      if (data && data.length > 0) {
        const userIds = data.map(advisor => advisor.user_id);
        const { data: profiles, error: profilesError } = await supabase
          .from('profiles')
          .select('user_id, full_name, email')
          .in('user_id', userIds);

        if (profilesError) throw profilesError;

        // Combine advisors with their profiles
        const advisorsWithProfiles = data.map(advisor => ({
          ...advisor,
          profiles: profiles?.find(profile => profile.user_id === advisor.user_id) || {
            full_name: 'Unknown',
            email: 'unknown@example.com'
          }
        }));

        setAdvisors(advisorsWithProfiles);
      } else {
        setAdvisors([]);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch advisors",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredAdvisors = advisors.filter(advisor => {
    const matchesName = advisor.profiles.full_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = selectedSpecialization === '' || 
      advisor.specializations.some(spec => spec.toLowerCase().includes(selectedSpecialization.toLowerCase()));
    return matchesName && matchesSpecialization;
  });

  const allSpecializations = Array.from(
    new Set(advisors.flatMap(advisor => advisor.specializations))
  );

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Find Financial Advisors</h1>
        <p className="text-muted-foreground">Connect with SEBI-certified financial experts for personalized advice</p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search advisors by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <select
              value={selectedSpecialization}
              onChange={(e) => setSelectedSpecialization(e.target.value)}
              className="pl-10 pr-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            >
              <option value="">All Specializations</option>
              {allSpecializations.map((spec, index) => (
                <option key={index} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Advisors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredAdvisors.map((advisor) => (
          <Card key={advisor.id} className="hover:shadow-lg transition-shadow group">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{advisor.profiles.full_name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-success" />
                      SEBI Certified
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {advisor.experience_years}+ years
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Rating and Reviews */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{advisor.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({advisor.total_reviews} reviews)
                  </span>
                </div>

                {/* Bio */}
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {advisor.bio || "Experienced financial advisor helping clients achieve their financial goals through personalized investment strategies and comprehensive financial planning."}
                </p>

                {/* Specializations */}
                <div className="flex flex-wrap gap-1">
                  {advisor.specializations.slice(0, 3).map((spec, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {spec}
                    </Badge>
                  ))}
                  {advisor.specializations.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{advisor.specializations.length - 3} more
                    </Badge>
                  )}
                </div>

                {/* Pricing */}
                <div className="grid grid-cols-2 gap-4 p-3 bg-muted/50 rounded-lg">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <DollarSign className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Student</span>
                    </div>
                    <p className="text-sm font-semibold">₹{advisor.student_fee}</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <DollarSign className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Business</span>
                    </div>
                    <p className="text-sm font-semibold">₹{advisor.business_fee}</p>
                  </div>
                </div>

                {/* Session Info */}
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>30 min session</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>Online</span>
                  </div>
                </div>

                {/* Book Button */}
                <Button 
                  className="w-full"
                  onClick={() => {
                    setSelectedAdvisor(advisor);
                    setBookingDialogOpen(true);
                  }}
                >
                  Book Consultation
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredAdvisors.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-muted-foreground mb-2">No advisors found</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Try adjusting your search criteria or browse all available advisors.
          </p>
          <Button variant="outline" onClick={() => {
            setSearchTerm('');
            setSelectedSpecialization('');
          }}>
            Clear Filters
          </Button>
        </div>
      )}

      {/* Booking Dialog */}
      <BookingDialog
        advisor={selectedAdvisor}
        open={bookingDialogOpen}
        onOpenChange={setBookingDialogOpen}
      />
    </div>
  );
};

export default Advisors;