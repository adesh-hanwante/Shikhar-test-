import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Bot, 
  Send, 
  TrendingUp, 
  PiggyBank, 
  CreditCard, 
  Shield,
  Lightbulb,
  MessageSquare,
  Zap
} from 'lucide-react';

const AIAssistant = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm your AI Financial Assistant. I can help you with budgeting, investment advice, financial planning, and answer any finance-related questions. What would you like to know today?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickActions = [
    {
      icon: TrendingUp,
      title: "Investment Advice",
      description: "Get personalized investment recommendations",
      prompt: "I want to start investing. What are some good options for beginners?"
    },
    {
      icon: PiggyBank,
      title: "Savings Plan",
      description: "Create a savings strategy for your goals",
      prompt: "Help me create a savings plan for my financial goals"
    },
    {
      icon: CreditCard,
      title: "Budget Analysis",
      description: "Analyze your spending patterns",
      prompt: "Can you help me analyze my spending and create a budget?"
    },
    {
      icon: Shield,
      title: "Insurance Guide",
      description: "Learn about insurance options",
      prompt: "What types of insurance do I need and how much coverage?"
    }
  ];

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = messageText || inputMessage.trim();
    if (!textToSend) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: generateAIResponse(textToSend),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('invest') || lowerMessage.includes('investment')) {
      return "Great question about investing! For beginners, I recommend starting with:\n\n• **Mutual Funds**: Diversified and professionally managed\n• **SIP (Systematic Investment Plan)**: Start with ₹1,000-2,000 monthly\n• **Index Funds**: Low cost and market returns\n• **ELSS Funds**: Tax saving with growth potential\n\nBefore investing, ensure you have:\n• Emergency fund (6 months expenses)\n• Health insurance\n• Clear financial goals\n\nWould you like me to explain any of these options in detail?";
    }
    
    if (lowerMessage.includes('budget') || lowerMessage.includes('spending')) {
      return "Let's create a smart budget! The 50/30/20 rule is a great starting point:\n\n• **50% for Needs**: Rent, groceries, utilities, transport\n• **30% for Wants**: Entertainment, dining out, hobbies\n• **20% for Savings & Debt**: Emergency fund, investments, loan payments\n\nTo analyze your spending:\n1. Track expenses for a month\n2. Categorize each expense\n3. Identify areas to optimize\n4. Set realistic limits\n\nWould you like me to help you set up a personalized budget based on your income?";
    }
    
    if (lowerMessage.includes('save') || lowerMessage.includes('saving')) {
      return "Excellent! Building a savings habit is crucial. Here's a step-by-step approach:\n\n**Emergency Fund First**:\n• Save 3-6 months of expenses\n• Keep in liquid savings account\n• This is your financial safety net\n\n**Goal-based Savings**:\n• Short-term (1-3 years): FD, Liquid funds\n• Medium-term (3-7 years): Balanced funds, Debt funds\n• Long-term (7+ years): Equity funds, PPF\n\n**Automate Your Savings**:\n• Set up automatic transfers\n• Pay yourself first\n• Start small, increase gradually\n\nWhat specific goal are you saving for?";
    }
    
    if (lowerMessage.includes('insurance')) {
      return "Insurance is essential for financial security! Here's what you need:\n\n**Must-Have Insurance**:\n• **Health Insurance**: ₹5-10 lakhs minimum coverage\n• **Term Life Insurance**: 10-15x your annual income\n• **Accidental Insurance**: Additional protection\n\n**Optional but Good**:\n• Vehicle insurance (if you own a vehicle)\n• Home insurance (for homeowners)\n\n**Avoid**:\n• ULIPs (mix insurance with investment)\n• Money-back policies\n• Endowment plans\n\n**Rule**: Keep insurance and investment separate!\n\nDo you have any existing insurance policies I can help you review?";
    }
    
    if (lowerMessage.includes('tax') || lowerMessage.includes('80c')) {
      return "Smart tax planning can save you thousands! Here are key strategies:\n\n**Section 80C (₹1.5 lakh limit)**:\n• ELSS Mutual Funds (3-year lock-in)\n• PPF (15-year lock-in, tax-free returns)\n• Life insurance premiums\n• Home loan principal\n\n**Other Deductions**:\n• 80D: Health insurance premiums\n• 80E: Education loan interest\n• HRA: If you pay rent\n\n**Pro Tips**:\n• Start tax planning early in the year\n• Don't invest just for tax saving\n• Focus on long-term wealth creation\n\nNeed help choosing the best 80C investments for you?";
    }
    
    // Default response
    return "I understand you're asking about financial planning. I can help you with:\n\n• Investment strategies and portfolio building\n• Budget creation and expense tracking\n• Savings plans for different goals\n• Insurance planning and coverage\n• Tax optimization strategies\n• Debt management advice\n• Retirement planning\n\nCould you be more specific about what you'd like to know? For example, you could ask:\n- 'How should I start investing with ₹5,000 per month?'\n- 'What's the best way to save for a house down payment?'\n- 'How much life insurance do I need?'";
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">AI Financial Assistant</h1>
        <p className="text-muted-foreground">Get instant answers to your financial questions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start text-left h-auto p-3"
                    onClick={() => handleSendMessage(action.prompt)}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-sm">{action.title}</div>
                        <div className="text-xs text-muted-foreground">{action.description}</div>
                      </div>
                    </div>
                  </Button>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-warning" />
                Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="p-2 bg-muted rounded-lg">
                  <strong>Pro Tip:</strong> Ask specific questions for better advice. Instead of "How to invest?", try "I have ₹10,000 monthly to invest for 10 years."
                </div>
                <div className="p-2 bg-muted rounded-lg">
                  <strong>Remember:</strong> This AI provides general guidance. Consult certified advisors for complex financial decisions.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-6 w-6 text-primary" />
                Chat with AI Assistant
              </CardTitle>
              <CardDescription>Ask me anything about personal finance</CardDescription>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.type === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {message.type === 'bot' && (
                          <Bot className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        )}
                        <div>
                          <div className="whitespace-pre-wrap text-sm">
                            {message.content}
                          </div>
                          <div className="text-xs opacity-70 mt-1">
                            {message.timestamp.toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                      <div className="flex items-center gap-2">
                        <Bot className="h-5 w-5 text-primary" />
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex gap-2"
              >
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask me about budgeting, investments, savings..."
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button type="submit" disabled={!inputMessage.trim() || isTyping}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;