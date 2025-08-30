import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Label } from './ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Inbox,
  MessageCircle,
  Phone,
  Mail,
  Search,
  Plus,
  MoreHorizontal,
  Clock,
  AlertCircle,
  CheckCircle2,
  Star,
  Bot,
  FileText,
  TrendingUp,
  Users,
  Timer
} from 'lucide-react';

export function CustomerSupport() {
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isNewTicketOpen, setIsNewTicketOpen] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState('');

  const supportStats = [
    {
      title: 'Open Tickets',
      value: '23',
      change: '+5',
      icon: Inbox,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Avg Response Time',
      value: '2.4h',
      change: '-0.3h',
      icon: Timer,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Customer Satisfaction',
      value: '4.8/5',
      change: '+0.2',
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Resolved Today',
      value: '18',
      change: '+3',
      icon: CheckCircle2,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ];

  const tickets = [
    {
      id: '#TK-1247',
      subject: 'Unable to access dashboard after login',
      customer: 'John Smith',
      email: 'john.smith@email.com',
      status: 'Open',
      priority: 'High',
      assignee: 'Sarah Wilson',
      created: '2 hours ago',
      lastUpdate: '30 mins ago',
      messages: 3,
      channel: 'Email',
      tags: ['Login Issue', 'Dashboard']
    },
    {
      id: '#TK-1246',
      subject: 'Feature request: Dark mode support',
      customer: 'Emily Davis',
      email: 'emily.davis@email.com',
      status: 'In Progress',
      priority: 'Medium',
      assignee: 'Mike Johnson',
      created: '5 hours ago',
      lastUpdate: '2 hours ago',
      messages: 5,
      channel: 'Chat',
      tags: ['Feature Request', 'UI/UX']
    },
    {
      id: '#TK-1245',
      subject: 'Billing inquiry about subscription',
      customer: 'Robert Wilson',
      email: 'robert.wilson@email.com',
      status: 'Resolved',
      priority: 'Low',
      assignee: 'Alex Thompson',
      created: '1 day ago',
      lastUpdate: '4 hours ago',
      messages: 7,
      channel: 'Phone',
      tags: ['Billing', 'Subscription']
    },
    {
      id: '#TK-1244',
      subject: 'API integration documentation needed',
      customer: 'Tech Solutions Inc.',
      email: 'dev@techsolutions.com',
      status: 'Open',
      priority: 'Medium',
      assignee: 'Mike Johnson',
      created: '1 day ago',
      lastUpdate: '6 hours ago',
      messages: 2,
      channel: 'Email',
      tags: ['API', 'Documentation']
    }
  ];

  const knowledgeBase = [
    {
      id: 1,
      title: 'Getting Started Guide',
      category: 'Setup',
      views: 1247,
      helpful: 89,
      lastUpdated: '2024-02-20'
    },
    {
      id: 2,
      title: 'Troubleshooting Login Issues',
      category: 'Account',
      views: 892,
      helpful: 76,
      lastUpdated: '2024-02-25'
    },
    {
      id: 3,
      title: 'API Authentication Guide',
      category: 'Development',
      views: 634,
      helpful: 92,
      lastUpdated: '2024-02-22'
    },
    {
      id: 4,
      title: 'Billing and Subscription FAQ',
      category: 'Billing',
      views: 523,
      helpful: 85,
      lastUpdated: '2024-02-18'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'bg-red-100 text-red-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Resolved': return 'bg-green-100 text-green-700';
      case 'Closed': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const generateAISuggestion = (ticketSubject) => {
    const suggestions = {
      'login': "Based on similar tickets, this appears to be a common authentication issue. Suggested response: 'Thank you for reaching out. This looks like a browser cache issue. Please try clearing your browser cache and cookies, then log in again. If the issue persists, please try using an incognito/private browser window.'",
      'feature': "This is a feature request that we've received from multiple customers. Suggested response: 'Thank you for your feedback! Dark mode is indeed a popular request. I'm pleased to inform you that this feature is currently in development and planned for our next major release.'",
      'billing': "This appears to be a billing inquiry. Suggested response: 'I'd be happy to help you with your billing question. Let me review your account details and provide you with the information you need. I'll have a complete response for you within the next hour.'",
      'api': "Technical documentation request detected. Suggested response: 'Thank you for your interest in our API. I'll send you our comprehensive API documentation and integration examples. For complex integrations, we also offer dedicated developer support.'"
    };

    const subject = ticketSubject.toLowerCase();
    if (subject.includes('login') || subject.includes('access')) return suggestions['login'];
    if (subject.includes('feature') || subject.includes('dark mode')) return suggestions['feature'];
    if (subject.includes('billing') || subject.includes('subscription')) return suggestions['billing'];
    if (subject.includes('api') || subject.includes('documentation')) return suggestions['api'];
    
    return "AI suggestion: This ticket requires a personalized response. Consider checking the customer's account history and previous interactions for context.";
  };

  const handleTicketSelect = (ticket) => {
    setSelectedTicket(ticket);
    setAiSuggestion(generateAISuggestion(ticket.subject));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Customer Support</h1>
          <p className="text-gray-600">Manage customer inquiries and support tickets</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isNewTicketOpen} onOpenChange={setIsNewTicketOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Ticket
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create New Ticket</DialogTitle>
                <DialogDescription>
                  Create a new support ticket on behalf of a customer
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="customer">Customer Email</Label>
                  <Input id="customer" placeholder="customer@email.com" />
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Brief description of the issue" />
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Detailed description of the issue" />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsNewTicketOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsNewTicketOpen(false)}>
                    Create Ticket
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Support Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {supportStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {stat.change} from yesterday
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ticket List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Support Tickets</CardTitle>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search..." className="pl-10 w-40" />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-96 overflow-y-auto">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${
                      selectedTicket?.id === ticket.id ? 'bg-blue-50 border-blue-200' : ''
                    }`}
                    onClick={() => handleTicketSelect(ticket)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-sm text-gray-500">{ticket.id}</span>
                          <Badge className={getStatusColor(ticket.status)}>
                            {ticket.status}
                          </Badge>
                        </div>
                        <h4 className="text-sm mb-1">{ticket.subject}</h4>
                        <p className="text-xs text-gray-600">{ticket.customer}</p>
                      </div>
                      <div className="text-right">
                        <AlertCircle className={`h-4 w-4 ${getPriorityColor(ticket.priority)}`} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-2">
                        {ticket.channel === 'Email' && <Mail className="h-3 w-3" />}
                        {ticket.channel === 'Chat' && <MessageCircle className="h-3 w-3" />}
                        {ticket.channel === 'Phone' && <Phone className="h-3 w-3" />}
                        <span>{ticket.channel}</span>
                      </div>
                      <span>{ticket.created}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Ticket Details */}
        <div className="lg:col-span-2">
          {selectedTicket ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{selectedTicket.subject}</CardTitle>
                    <CardDescription>
                      {selectedTicket.id} • {selectedTicket.customer} • {selectedTicket.created}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(selectedTicket.status)}>
                      {selectedTicket.status}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Change Status</DropdownMenuItem>
                        <DropdownMenuItem>Assign to</DropdownMenuItem>
                        <DropdownMenuItem>Add to Escalation</DropdownMenuItem>
                        <DropdownMenuItem>Merge Tickets</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Customer Info */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarFallback>
                        {selectedTicket.customer.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="text-sm">{selectedTicket.customer}</h4>
                      <p className="text-xs text-gray-500">{selectedTicket.email}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="text-gray-600">Assigned to</p>
                    <p>{selectedTicket.assignee}</p>
                  </div>
                </div>

                {/* AI Suggestion */}
                {aiSuggestion && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <Bot className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="text-sm text-blue-900 mb-2">AI Assistant Suggestion</h4>
                        <p className="text-sm text-blue-800">{aiSuggestion}</p>
                        <div className="flex space-x-2 mt-3">
                          <Button size="sm" variant="outline" className="border-blue-300">
                            Use Suggestion
                          </Button>
                          <Button size="sm" variant="ghost" className="text-blue-600">
                            Dismiss
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Conversation */}
                <div className="space-y-4">
                  <h4 className="text-sm">Conversation ({selectedTicket.messages} messages)</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-100 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">{selectedTicket.customer}</span>
                        <span className="text-xs text-gray-500">{selectedTicket.created}</span>
                      </div>
                      <p className="text-sm">
                        I'm having trouble accessing my dashboard after logging in. The page loads but shows a blank screen. I've tried refreshing multiple times but the issue persists.
                      </p>
                    </div>
                    
                    <div className="p-3 bg-blue-100 rounded-lg ml-8">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">{selectedTicket.assignee}</span>
                        <span className="text-xs text-gray-500">1 hour ago</span>
                      </div>
                      <p className="text-sm">
                        Hi {selectedTicket.customer.split(' ')[0]}, thank you for reaching out. I'm looking into this issue right away. Can you please tell me which browser you're using and if you've tried clearing your cache?
                      </p>
                    </div>
                  </div>
                </div>

                {/* Reply Box */}
                <div className="space-y-3">
                  <Label htmlFor="reply">Reply to Customer</Label>
                  <Textarea 
                    id="reply" 
                    placeholder="Type your response here..."
                    className="min-h-[100px]"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Select defaultValue="reply">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="reply">Reply</SelectItem>
                          <SelectItem value="internal">Internal Note</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm">
                        <Bot className="mr-2 h-4 w-4" />
                        AI Assist
                      </Button>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline">Save Draft</Button>
                      <Button>Send Reply</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Inbox className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg text-gray-600 mb-2">Select a Ticket</h3>
                <p className="text-gray-500">Choose a ticket from the list to view details and respond to customers</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Knowledge Base */}
      <Card>
        <CardHeader>
          <CardTitle>Knowledge Base</CardTitle>
          <CardDescription>Help customers with self-service resources</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {knowledgeBase.map((article) => (
              <div key={article.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <FileText className="h-5 w-5 text-blue-500 mt-0.5" />
                  <Badge variant="secondary">{article.category}</Badge>
                </div>
                <h4 className="text-sm mb-2">{article.title}</h4>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      {article.views}
                    </span>
                    <span className="flex items-center">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {article.helpful}%
                    </span>
                  </div>
                  <span>{article.lastUpdated}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}