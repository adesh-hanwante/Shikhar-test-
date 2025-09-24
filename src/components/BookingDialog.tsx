import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Calendar, Clock, DollarSign, User } from 'lucide-react';

interface Advisor {
  id: string;
  user_id: string;
  student_fee: number;
  business_fee: number;
  profiles: {
    full_name: string;
    email: string;
  };
}

interface BookingDialogProps {
  advisor: Advisor | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const BookingDialog = ({ advisor, open, onOpenChange }: BookingDialogProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    appointmentDate: '',
    appointmentTime: '',
    clientType: 'student' as 'student' | 'business',
    notes: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!advisor || !user) return;

    setLoading(true);
    try {
      const appointmentDateTime = new Date(`${formData.appointmentDate}T${formData.appointmentTime}`);
      const sessionFee = formData.clientType === 'student' ? advisor.student_fee : advisor.business_fee;

      const { error } = await supabase
        .from('appointments')
        .insert({
         advisor_id: advisor.user_id,
          client_id: user.id,
          appointment_date: appointmentDateTime.toISOString(),
          client_type: formData.clientType,
          session_fee: sessionFee,
          notes: formData.notes,
          status: 'pending'
        });

      if (error) throw error;

      toast({
        title: "Appointment Booked!",
        description: "Your appointment has been scheduled. The advisor will confirm shortly.",
      });

      onOpenChange(false);
      setFormData({
        appointmentDate: '',
        appointmentTime: '',
        clientType: 'student',
        notes: ''
      });
    } catch (error: any) {
      toast({
        title: "Booking Failed",
        description: error.message || "Failed to book appointment",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  if (!advisor) return null;

  const sessionFee = formData.clientType === 'student' ? advisor.student_fee : advisor.business_fee;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Book Session with {advisor.profiles.full_name}
          </DialogTitle>
          <DialogDescription>
            Schedule a consultation with this financial advisor
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleBookAppointment} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.appointmentDate}
                onChange={(e) => handleInputChange('appointmentDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={formData.appointmentTime}
                onChange={(e) => handleInputChange('appointmentTime', e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <Label>Client Type</Label>
            <RadioGroup
              value={formData.clientType}
              onValueChange={(value) => handleInputChange('clientType', value)}
              className="mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="student" id="student" />
                <Label htmlFor="student">Student - ₹{advisor.student_fee}</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="business" id="business" />
                <Label htmlFor="business">Business Owner - ₹{advisor.business_fee}</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any specific topics you'd like to discuss..."
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows={3}
            />
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Session Fee:
              </span>
              <span className="font-semibold">₹{sessionFee}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Duration:
              </span>
              <span>30 minutes</span>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? "Booking..." : "Book Session"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingDialog;