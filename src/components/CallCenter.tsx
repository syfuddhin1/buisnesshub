import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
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
import {
  Phone,
  PhoneCall,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  User,
  Clock,
  MessageSquare,
  Bot,
  FileText,
  Plus,
  Search,
  Filter,
  Star,
  History,
  PauseCircle,
  PlayCircle,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Users,
  Hash,
  Calendar as CalendarIcon
} from 'lucide-react';

export function CallCenter({ user }) {
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [callDuration, setCallDuration] = useState('00:00');
  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [callNotes, setCallNotes] = useState('');
  const [isDialPadOpen, setIsDialPadOpen] = useState(false);

  const callStats = [
    {
      title: 'Calls Today',
      value: '23',
      change: '+5',
      icon: Phone,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Avg Call Duration',
      value: '4m 32s',
      change: '-30s',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Resolution Rate',
      value: '89%',
      change: '+3%',
      icon: CheckCircle2,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Customer Satisfaction',
      value: '4.7/5',
      change: '+0.2',
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    }
  ];

  const incomingCalls = [
    {
      id: 1,
      customerName: 'John Smith',
      customerNumber: '+1 (555) 123-4567',
      customerEmail: 'john.smith@email.com',
      accountType: 'Premium',
      lastContact: '2 days ago',
      issue: 'Billing inquiry',
      priority: 'Medium',
      waitTime: '00:45'
    },
    {
      id: 2,
      customerName: 'Emily Davis',
      customerNumber: '+1 (555) 234-5678',
      customerEmail: 'emily.davis@email.com',
      accountType: 'Basic',
      lastContact: '1 week ago',
      issue: 'Technical support',
      priority: 'High',
      waitTime: '02:15'
    }
  ];

  const recentCalls = [
    {
      id: 3,
      customerName: 'Robert Wilson',
      duration: '6m 23s',
      outcome: 'Resolved',
      type: 'Support',
      timestamp: '10:30 AM',
      notes: 'Password reset completed, customer satisfied',
      rating: 5
    },
    {
      id: 4,
      customerName: 'Sarah Johnson',
      duration: '3m 45s',
      outcome: 'Follow-up needed',
      type: 'Sales',
      timestamp: '9:15 AM',
      notes: 'Interested in enterprise plan, sending proposal',
      rating: 4
    }
  ];

  const aiInsights = [
    {
      type: 'customer_history',
      title: 'Customer History Alert',
      content: 'This customer had a billing issue 2 months ago that was resolved by offering a 10% discount.',
      confidence: 95
    },
    {
      type: 'suggested_response',
      title: 'Suggested Response',
      content: 'Based on the issue, consider offering: "I understand your frustration. Let me check your account and see how we can resolve this quickly."',
      confidence: 87
    },
    {
      type: 'upsell_opportunity',
      title: 'Upsell Opportunity',
      content: 'Customer usage patterns suggest they would benefit from our Premium plan upgrade.',
      confidence: 73
    }
  ];

  const handleAnswerCall = (call) => {
    setCurrentCustomer(call);
    setIsCallActive(true);
    setAiSuggestions(aiInsights);
    // Start call timer simulation
    let seconds = 0;
    const timer = setInterval(() => {
      seconds++;
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      setCallDuration(`${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`);
    }, 1000);
  };

  const handleEndCall = () => {
    setIsCallActive(false);
    setCurrentCustomer(null);
    setCallDuration('00:00');
    setAiSuggestions([]);
    setCallNotes('');
  };

  const autoFillForm = (field, value) => {
    // AI-powered form auto-fill functionality
    console.log(`Auto-filling ${field} with ${value}`);
  };

  if (isCallActive && currentCustomer) {
    return (
      <div className="fixed inset-0 bg-white z-50 p-6">
        <div className="h-full flex">
          {/* Call Interface */}
          <div className="flex-1 mr-6">
            <div className="h-full flex flex-col">
              {/* Call Header */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl">{currentCustomer.customerName}</h2>
                      <p className="text-gray-600">{currentCustomer.customerNumber}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge className="bg-blue-100 text-blue-700">{currentCustomer.accountType}</Badge>
                        <Badge className={currentCustomer.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}>
                          {currentCustomer.priority} Priority
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl">{callDuration}</p>
                    <p className="text-gray-600">Call Duration</p>
                  </div>
                </div>
              </div>

              {/* Customer Information */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span>{currentCustomer.customerEmail}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Account Type:</span>
                      <span>{currentCustomer.accountType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Contact:</span>
                      <span>{currentCustomer.lastContact}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Issue Type:</span>
                      <span>{currentCustomer.issue}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full justify-start" onClick={() => autoFillForm('refund', '10%')}>
                      <Bot className="mr-2 h-4 w-4" />
                      Issue 10% Refund
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={() => autoFillForm('escalate', 'manager')}>
                      <AlertCircle className="mr-2 h-4 w-4" />
                      Escalate to Manager
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={() => autoFillForm('followup', 'tomorrow')}>
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      Schedule Follow-up
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={() => autoFillForm('upgrade', 'premium')}>
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Offer Upgrade
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Call Notes */}
              <Card className="flex-1">
                <CardHeader>
                  <CardTitle>Call Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={callNotes}
                    onChange={(e) => setCallNotes(e.target.value)}
                    placeholder="Enter call notes and customer feedback..."
                    className="min-h-[200px] w-full"
                  />
                </CardContent>
              </Card>

              {/* Call Controls */}
              <div className="mt-6 flex items-center justify-center space-x-4">
                <Button
                  variant={isMuted ? "destructive" : "secondary"}
                  size="lg"
                  className="rounded-full w-16 h-16"
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  className="rounded-full w-16 h-16"
                >
                  <PauseCircle className="h-6 w-6" />
                </Button>

                <Button
                  variant="destructive"
                  size="lg"
                  className="rounded-full w-20 h-20"
                  onClick={handleEndCall}
                >
                  <PhoneOff className="h-8 w-8" />
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  className="rounded-full w-16 h-16"
                  onClick={() => setIsDialPadOpen(true)}
                >
                  <Hash className="h-6 w-6" />
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  className="rounded-full w-16 h-16"
                >
                  <Volume2 className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </div>

          {/* AI Assistant Sidebar */}
          <div className="w-80 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bot className="mr-2 h-5 w-5 text-purple-600" />
                  AI Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiSuggestions.map((suggestion, index) => (
                  <div key={index} className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <h4 className="text-sm text-purple-900 mb-1">{suggestion.title}</h4>
                    <p className="text-xs text-purple-800 mb-2">{suggestion.content}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {suggestion.confidence}% confidence
                      </Badge>
                      <Button size="sm" variant="outline">
                        Apply
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="p-2 bg-gray-50 rounded">
                    <p className="text-gray-600">2 months ago</p>
                    <p>Billing issue resolved with 10% discount</p>
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    <p className="text-gray-600">6 months ago</p>
                    <p>Upgraded to Premium plan</p>
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    <p className="text-gray-600">1 year ago</p>
                    <p>Initial account setup</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Script Suggestions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full text-left justify-start text-xs p-2 h-auto">
                  "I understand your concern. Let me look into this for you right away."
                </Button>
                <Button variant="outline" className="w-full text-left justify-start text-xs p-2 h-auto">
                  "Thank you for being a valued customer. Here's what I can do to help..."
                </Button>
                <Button variant="outline" className="w-full text-left justify-start text-xs p-2 h-auto">
                  "I've found a solution that should resolve this issue completely."
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Call Center</h1>
          <p className="text-gray-600">Manage customer calls with AI-powered assistance</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Phone className="mr-2 h-4 w-4" />
            Make Call
          </Button>
          <Button>
            <PhoneCall className="mr-2 h-4 w-4" />
            Answer Queue
          </Button>
        </div>
      </div>

      {/* Call Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {callStats.map((stat, index) => {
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

      <Tabs defaultValue="queue" className="space-y-4">
        <TabsList>
          <TabsTrigger value="queue">Call Queue</TabsTrigger>
          <TabsTrigger value="recent">Recent Calls</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="queue" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Incoming Calls */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Incoming Calls
                  <Badge variant="destructive">{incomingCalls.length}</Badge>
                </CardTitle>
                <CardDescription>Customers waiting to be served</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {incomingCalls.map((call) => (
                  <div key={call.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-sm mb-1">{call.customerName}</h4>
                        <p className="text-xs text-gray-600 mb-1">{call.customerNumber}</p>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary">{call.accountType}</Badge>
                          <Badge className={call.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}>
                            {call.priority}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-red-600">Wait: {call.waitTime}</p>
                        <p className="text-xs text-gray-500">{call.issue}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1" onClick={() => handleAnswerCall(call)}>
                        <Phone className="mr-2 h-4 w-4" />
                        Answer
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI Assistant Panel */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bot className="mr-2 h-5 w-5 text-purple-600" />
                  AI Call Assistant
                </CardTitle>
                <CardDescription>Real-time assistance for better customer service</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <h4 className="text-sm text-purple-900 mb-2">Features</h4>
                  <ul className="text-sm text-purple-800 space-y-1">
                    <li>• Real-time script suggestions</li>
                    <li>• Customer history insights</li>
                    <li>• Auto-form filling</li>
                    <li>• Sentiment analysis</li>
                    <li>• Smart escalation rules</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="text-sm text-blue-900 mb-2">Today's AI Insights</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• 15% faster call resolution</li>
                    <li>• 89% customer satisfaction</li>
                    <li>• 3 upsells identified</li>
                  </ul>
                </div>

                <Button className="w-full">
                  <Bot className="mr-2 h-4 w-4" />
                  Enable AI Assistant
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Calls</CardTitle>
              <CardDescription>Your call history and outcomes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentCalls.map((call) => (
                  <div key={call.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-sm">{call.customerName}</h4>
                          <Badge variant="secondary">{call.type}</Badge>
                          <Badge className={call.outcome === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}>
                            {call.outcome}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">{call.notes}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {call.duration}
                          </span>
                          <span>{call.timestamp}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < call.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                        <Button variant="outline" size="sm">
                          <History className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Call Volume Trends</CardTitle>
                <CardDescription>Daily call volume and patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                    <p>Call analytics chart would be displayed here</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Agent performance overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Handle Time</span>
                    <span className="text-sm">4m 32s</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }} />
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">First Call Resolution</span>
                    <span className="text-sm">89%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '89%' }} />
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Customer Satisfaction</span>
                    <span className="text-sm">4.7/5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '94%' }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Call Center Settings</CardTitle>
              <CardDescription>Configure your call center preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3>AI Assistant Settings</h3>
                <div className="space-y-3 mt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Enable real-time suggestions</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Auto-fill customer data</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Sentiment analysis alerts</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </div>
              </div>

              <div>
                <h3>Call Routing</h3>
                <div className="space-y-3 mt-3">
                  <div>
                    <Label htmlFor="queue-timeout">Queue timeout (minutes)</Label>
                    <Input id="queue-timeout" type="number" defaultValue="5" className="w-24" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Automatic call distribution</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </div>
              </div>

              <div>
                <h3>Recording & Compliance</h3>
                <div className="space-y-3 mt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Record all calls</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Quality monitoring</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}