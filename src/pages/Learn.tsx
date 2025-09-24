import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  BookOpen, 
  Clock, 
  Search, 
  TrendingUp, 
  PiggyBank, 
  Shield, 
  Calculator,
  CreditCard,
  Home,
  User
} from 'lucide-react';

interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  author: string;
  read_time_minutes: number;
  created_at: string;
}

const Learn = () => {
  const { toast } = useToast();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [articleDialogOpen, setArticleDialogOpen] = useState(false);

  const categories = [
    { value: 'budgeting', label: 'Budgeting', icon: Calculator },
    { value: 'saving', label: 'Saving', icon: PiggyBank },
    { value: 'investing', label: 'Investing', icon: TrendingUp },
    { value: 'insurance', label: 'Insurance', icon: Shield },
    { value: 'taxes', label: 'Taxes', icon: CreditCard },
    { value: 'retirement', label: 'Retirement', icon: Home }
  ];

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setArticles(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch articles",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredArticles = articles.filter(article => {
    const matchesSearch = 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'all' || article.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });


  const openArticle = (article: Article) => {
    setSelectedArticle(article);
    setArticleDialogOpen(true);
  };

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(cat => cat.value === category);
    return categoryData?.icon || BookOpen;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      budgeting: 'bg-blue-100 text-blue-800',
      saving: 'bg-green-100 text-green-800',
      investing: 'bg-purple-100 text-purple-800',
      insurance: 'bg-orange-100 text-orange-800',
      taxes: 'bg-red-100 text-red-800',
      retirement: 'bg-indigo-100 text-indigo-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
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
        <h1 className="text-3xl font-bold text-foreground mb-2">Financial Literacy Hub</h1>
        <p className="text-muted-foreground">Learn essential financial concepts to make informed decisions</p>
      </div>

      {/* Category Overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {categories.map((category) => {
          const Icon = category.icon;
          const articleCount = articles.filter(article => article.category === category.value).length;
          return (
            <Card 
              key={category.value}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selectedCategory === category.value ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedCategory(selectedCategory === category.value ? 'all' : category.value)}
            >
              <CardContent className="p-4 text-center">
                <Icon className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-medium text-sm">{category.label}</h3>
                <p className="text-xs text-muted-foreground mt-1">{articleCount} articles</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => {
          const Icon = getCategoryIcon(article.category);
          return (
            <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Icon className="h-6 w-6 text-primary flex-shrink-0" />
                  <Badge className={getCategoryColor(article.category)}>
                    {categories.find(cat => cat.value === article.category)?.label}
                  </Badge>
                </div>
                <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                <CardDescription className="line-clamp-3">
                  {article.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {article.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {article.read_time_minutes} min read
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => openArticle(article)}
                >
                  Read Article
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-muted-foreground mb-2">No articles found</h3>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search criteria or check back later for new content.
          </p>
        </div>
      )}

      {/* Article Dialog */}
      <Dialog open={articleDialogOpen} onOpenChange={setArticleDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedArticle && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={getCategoryColor(selectedArticle.category)}>
                    {categories.find(cat => cat.value === selectedArticle.category)?.label}
                  </Badge>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {selectedArticle.read_time_minutes} min read
                  </div>
                </div>
                <DialogTitle className="text-2xl">{selectedArticle.title}</DialogTitle>
                <DialogDescription className="text-base">
                  By {selectedArticle.author} • {new Date(selectedArticle.created_at).toLocaleDateString()}
                </DialogDescription>
              </DialogHeader>
              
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                  {selectedArticle.content}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Educational Resources */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-foreground mb-6">Why Financial Literacy Matters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <TrendingUp className="h-8 w-8 text-success mb-2" />
              <CardTitle>Build Wealth</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Understanding investments and compound interest helps you grow your money over time and achieve financial independence.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-info mb-2" />
              <CardTitle>Protect Your Future</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Learn about insurance, emergency funds, and risk management to protect yourself and your family from financial hardships.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Calculator className="h-8 w-8 text-warning mb-2" />
              <CardTitle>Make Smart Decisions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Financial literacy empowers you to make informed decisions about loans, mortgages, taxes, and major purchases.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Learn;