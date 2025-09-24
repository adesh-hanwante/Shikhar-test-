import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  User, 
  MessageSquare,
  CheckCircle,
  XCircle,
  AlertCircle,
  Video,
  Phone
} from 'lucide-react';

interface Appointment {
  id: string;
  appointment_date: string;
  duration_minutes: number;
  status: string;
  client_type: string;
  session_fee: number;
  is_paid: boolean;
  notes: string;
  advisor: {
    full_name: string;
    email: string;
  };
  client: {
    full_name: string;
    email: string;
  };
}

const Appointments = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [chatDialogOpen, setChatDialogOpen] = useState(false);

  useEffect(() => {
    fetchAppointments();
  }, [user]);

  const fetchAppointments = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .eq('client_id', user.id)
        .order('appointment_date', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        // Get unique advisor and client IDs
        const advisorIds = [...new Set(data.map(apt => apt.advisor_id))];
        const clientIds = [...new Set(data.map(apt => apt.client_id))];
        const allUserIds = [...new Set([...advisorIds, ...clientIds])];

        // Fetch all profiles at once
        const { data: profiles, error: profilesError } = await supabase
          .from('profiles')
          .select('user_id, full_name, email')
          .in('user_id', allUserIds);

        if (profilesError) throw profilesError;

        // Transform the data to match our interface
        const transformedData = data.map(appointment => ({
          ...appointment,
          advisor: profiles?.find(profile => profile.user_id === appointment.advisor_id) || {
            full_name: 'Unknown Advisor',
            email: 'unknown@example.com'
          },
          client: profiles?.find(profile => profile.user_id === appointment.client_id) || {
            full_name: 'Unknown Client',
            email: 'unknown@example.com'
          }
        }));

        setAppointments(transformedData);
      } else {
        setAppointments([]);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch appointments",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return <AlertCircle className="h-4 w-4 text-warning" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success/10 text-success';
      case 'completed':
        return 'bg-success/10 text-success';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-warning/10 text-warning';
    }
  };

  const upcomingAppointments = appointments.filter(
    apt => new Date(apt.appointment_date) > new Date() && apt.status !== 'cancelled'
  );

  const pastAppointments = appointments.filter(
    apt => new Date(apt.appointment_date) <= new Date() || apt.status === 'completed'
  );

  const cancelledAppointments = appointments.filter(
    apt => apt.status === 'cancelled'
  );

  const renderAppointmentCard = (appointment: Appointment) => (
    <Card key={appointment.id} className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/10">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">{appointment.advisor?.full_name}</CardTitle>
              <CardDescription>{appointment.advisor?.email}</CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon(appointment.status)}
            <Badge className={getStatusColor(appointment.status)}>
              {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{new Date(appointment.appointment_date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{new Date(appointment.appointment_date).toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span>₹{appointment.session_fee}</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {appointment.client_type === 'student' ? 'Student' : 'Business Owner'}
              </Badge>
            </div>
          </div>

          {appointment.notes && (
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm">{appointment.notes}</p>
            </div>
          )}

          <div className="flex gap-2 pt-2 border-t">
            {appointment.status === 'confirmed' && new Date(appointment.appointment_date) > new Date() && (
              <>
                <Button variant="outline" size="sm" className="gap-2">
                  <Video className="h-4 w-4" />
                  Join Video Call
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2"
                  onClick={() => {
                    setSelectedAppointment(appointment);
                    setChatDialogOpen(true);
                  }}
                >
                  <MessageSquare className="h-4 w-4" />
                  Chat
                </Button>
              </>
            )}
            {appointment.status === 'completed' && (
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2"
                onClick={() => {
                  setSelectedAppointment(appointment);
                  setChatDialogOpen(true);
                }}
              >
                <MessageSquare className="h-4 w-4" />
                View Chat
              </Button>
            )}
            {appointment.status === 'pending' && (
              <Badge variant="secondary" className="gap-1">
                <AlertCircle className="h-3 w-3" />
                Awaiting Confirmation
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">My Appointments</h1>
        <p className="text-muted-foreground">Manage your scheduled sessions with financial advisors</p>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            Past ({pastAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="cancelled">
            Cancelled ({cancelledAppointments.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6">
          {upcomingAppointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">No upcoming appointments</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Book a session with a financial advisor to get started.
              </p>
              <Button>Find Advisors</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingAppointments.map(renderAppointmentCard)}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="mt-6">
          {pastAppointments.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">No past appointments</h3>
              <p className="text-sm text-muted-foreground">
                Your completed appointments will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pastAppointments.map(renderAppointmentCard)}
            </div>
          )}
        </TabsContent>

        <TabsContent value="cancelled" className="mt-6">
          {cancelledAppointments.length === 0 ? (
            <div className="text-center py-12">
              <XCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">No cancelled appointments</h3>
              <p className="text-sm text-muted-foreground">
                Cancelled appointments will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cancelledAppointments.map(renderAppointmentCard)}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Chat Dialog */}
      <Dialog open={chatDialogOpen} onOpenChange={setChatDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>
              Chat with {selectedAppointment?.advisor?.full_name}
            </DialogTitle>
            <DialogDescription>
              Appointment on {selectedAppointment && 
                new Date(selectedAppointment.appointment_date).toLocaleDateString()}
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 p-4 bg-muted/30 rounded-lg">
            <div className="text-center text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-4" />
              <p>Chat functionality will be available after the appointment is confirmed.</p>
              <p className="text-sm mt-2">You'll be able to communicate securely with your advisor here.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Appointments;