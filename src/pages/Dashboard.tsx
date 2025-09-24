import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PiggyBank, 
  CreditCard,
  Plus,
  Edit3
} from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface FinancialData {
  id?: string;
  month_year: string;
  income: number;
  expenses: number;
  savings: number;
  expense_categories: any;
}

const Dashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [financialData, setFinancialData] = useState<FinancialData[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingData, setEditingData] = useState<FinancialData | null>(null);
  const [formData, setFormData] = useState({
    month_year: new Date().toISOString().slice(0, 7),
    income: '',
    expenses: '',
    savings: ''
  });

  useEffect(() => {
    fetchFinancialData();
  }, [user]);

  const fetchFinancialData = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('financial_data')
        .select('*')
        .eq('user_id', user.id)
        .order('month_year', { ascending: false });

      if (error) throw error;

      setFinancialData(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch financial data",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const dataToSave = {
        user_id: user.id,
        month_year: formData.month_year + '-01',
        income: parseFloat(formData.income) || 0,
        expenses: parseFloat(formData.expenses) || 0,
        savings: parseFloat(formData.savings) || 0,
        expense_categories: {}
      };

      if (editingData?.id) {
        const { error } = await supabase
          .from('financial_data')
          .update(dataToSave)
          .eq('id', editingData.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('financial_data')
          .insert([dataToSave]);

        if (error) throw error;
      }

      toast({
        title: "Success",
        description: `Financial data ${editingData ? 'updated' : 'added'} successfully`
      });

      setDialogOpen(false);
      setEditingData(null);
      setFormData({
        month_year: new Date().toISOString().slice(0, 7),
        income: '',
        expenses: '',
        savings: ''
      });
      fetchFinancialData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save financial data",
        variant: "destructive"
      });
    }
  };

  const openEditDialog = (data: FinancialData) => {
    setEditingData(data);
    setFormData({
      month_year: data.month_year.slice(0, 7),
      income: data.income.toString(),
      expenses: data.expenses.toString(),
      savings: data.savings.toString()
    });
    setDialogOpen(true);
  };

  const currentMonth = financialData[0] || { income: 0, expenses: 0, savings: 0 };
  const totalSavings = financialData.reduce((sum, data) => sum + data.savings, 0);
  const avgIncome = financialData.length > 0 ? financialData.reduce((sum, data) => sum + data.income, 0) / financialData.length : 0;

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financial Dashboard</h1>
          <p className="text-muted-foreground mt-2">Track your income, expenses, and savings</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Financial Data
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingData ? 'Edit' : 'Add'} Financial Data</DialogTitle>
              <DialogDescription>
                Enter your financial information for the selected month
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="month">Month</Label>
                <Input
                  id="month"
                  type="month"
                  value={formData.month_year}
                  onChange={(e) => setFormData(prev => ({ ...prev, month_year: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="income">Income (₹)</Label>
                <Input
                  id="income"
                  type="number"
                  placeholder="50000"
                  value={formData.income}
                  onChange={(e) => setFormData(prev => ({ ...prev, income: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="expenses">Expenses (₹)</Label>
                <Input
                  id="expenses"
                  type="number"
                  placeholder="35000"
                  value={formData.expenses}
                  onChange={(e) => setFormData(prev => ({ ...prev, expenses: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="savings">Savings (₹)</Label>
                <Input
                  id="savings"
                  type="number"
                  placeholder="15000"
                  value={formData.savings}
                  onChange={(e) => setFormData(prev => ({ ...prev, savings: e.target.value }))}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                {editingData ? 'Update' : 'Add'} Data
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">₹{currentMonth.income.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Avg: ₹{avgIncome.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Expenses</CardTitle>
            <CreditCard className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">₹{currentMonth.expenses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {((currentMonth.expenses / currentMonth.income) * 100).toFixed(1)}% of income
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Savings</CardTitle>
            <PiggyBank className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">₹{totalSavings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Current: ₹{currentMonth.savings.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Financial History */}
      <Card>
        <CardHeader>
          <CardTitle>Financial History</CardTitle>
          <CardDescription>Your monthly financial data over time</CardDescription>
        </CardHeader>
        <CardContent>
          {financialData.length === 0 ? (
            <div className="text-center py-8">
              <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">No financial data yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Start tracking your finances by adding your first month's data
              </p>
              <Button onClick={() => setDialogOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Your First Entry
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {financialData.map((data) => (
                <div key={data.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-medium">
                      {new Date(data.month_year).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </div>
                    <div className="flex gap-6 text-sm">
                      <span className="text-success">Income: ₹{data.income.toLocaleString()}</span>
                      <span className="text-destructive">Expenses: ₹{data.expenses.toLocaleString()}</span>
                      <span className="text-accent">Savings: ₹{data.savings.toLocaleString()}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog(data)}
                  >
                    <Edit3 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;