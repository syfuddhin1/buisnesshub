import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar } from './ui/calendar';
import { Label } from './ui/label';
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
import { Switch } from './ui/switch';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  Plus,
  Calendar as CalendarIcon,
  TrendingUp,
  Users,
  MessageSquare,
  Heart,
  Share2,
  Mail,
  Bot,
  Image,
  Video,
  FileText,
  Send,
  Clock,
  Eye,
  Target,
  MousePointer
} from 'lucide-react';

export function MarketingHub() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isCreateCampaignOpen, setIsCreateCampaignOpen] = useState(false);
  const [isSchedulePostOpen, setIsSchedulePostOpen] = useState(false);

  const marketingStats = [
    {
      title: 'Total Reach',
      value: '47.2K',
      change: '+12.5%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Engagement Rate',
      value: '8.4%',
      change: '+2.1%',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100'
    },
    {
      title: 'Email Open Rate',
      value: '24.6%',
      change: '+3.2%',
      icon: Mail,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Click-through Rate',
      value: '3.8%',
      change: '+0.9%',
      icon: MousePointer,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  const socialPosts = [
    {
      id: 1,
      content: 'Excited to announce our new feature update! 🚀 Enhanced analytics dashboard now available.',
      platform: 'LinkedIn',
      status: 'Published',
      publishDate: '2024-02-27 10:00',
      engagement: { likes: 45, comments: 12, shares: 8 },
      hashtags: ['#ProductUpdate', '#Analytics', '#SaaS']
    },
    {
      id: 2,
      content: 'Customer success story: How TechCorp increased their productivity by 40% using our platform.',
      platform: 'Twitter',
      status: 'Scheduled',
      publishDate: '2024-02-28 14:30',
      engagement: { likes: 0, comments: 0, shares: 0 },
      hashtags: ['#CustomerSuccess', '#Productivity']
    },
    {
      id: 3,
      content: 'Behind the scenes: Our development team working on exciting new features.',
      platform: 'Instagram',
      status: 'Draft',
      publishDate: null,
      engagement: { likes: 0, comments: 0, shares: 0 },
      hashtags: ['#BehindTheScenes', '#Development', '#Team']
    }
  ];

  const emailCampaigns = [
    {
      id: 1,
      name: 'Q1 Product Updates',
      type: 'Newsletter',
      status: 'Sent',
      sentDate: '2024-02-25',
      recipients: 2847,
      openRate: 24.6,
      clickRate: 3.8,
      subject: 'Exciting Q1 Product Updates - Don\'t Miss Out!'
    },
    {
      id: 2,
      name: 'Welcome Series - Part 2',
      type: 'Automation',
      status: 'Active',
      sentDate: null,
      recipients: 156,
      openRate: 32.1,
      clickRate: 8.2,
      subject: 'Getting the most out of your BusinessHub account'
    },
    {
      id: 3,
      name: 'Spring Sale Campaign',
      type: 'Promotional',
      status: 'Draft',
      sentDate: null,
      recipients: 0,
      openRate: 0,
      clickRate: 0,
      subject: 'Spring Sale: 30% off all plans - Limited time!'
    }
  ];

  const engagementData = [
    { platform: 'LinkedIn', reach: 15420, engagement: 1247, clicks: 489 },
    { platform: 'Twitter', reach: 8930, engagement: 756, clicks: 234 },
    { platform: 'Instagram', reach: 12870, engagement: 1089, clicks: 312 },
    { platform: 'Facebook', reach: 9980, engagement: 834, clicks: 201 }
  ];

  const campaignPerformance = [
    { month: 'Jan', opens: 4200, clicks: 420, conversions: 84 },
    { month: 'Feb', opens: 4800, clicks: 480, conversions: 96 },
    { month: 'Mar', opens: 5200, clicks: 520, conversions: 104 }
  ];

  const audienceSegments = [
    { name: 'New Users', count: 1247, color: '#3b82f6' },
    { name: 'Active Users', count: 3891, color: '#10b981' },
    { name: 'Inactive Users', count: 892, color: '#f59e0b' },
    { name: 'VIP Customers', count: 234, color: '#8b5cf6' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Published': return 'bg-green-100 text-green-700';
      case 'Scheduled': return 'bg-blue-100 text-blue-700';
      case 'Draft': return 'bg-gray-100 text-gray-700';
      case 'Sent': return 'bg-green-100 text-green-700';
      case 'Active': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPlatformIcon = (platform) => {
    // Return generic icons for social platforms
    return MessageSquare;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Marketing Hub</h1>
          <p className="text-gray-600">Manage your marketing campaigns and social media presence</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isSchedulePostOpen} onOpenChange={setIsSchedulePostOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <CalendarIcon className="mr-2 h-4 w-4" />
                Schedule Post
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Schedule Social Media Post</DialogTitle>
                <DialogDescription>
                  Create and schedule a post across your social media platforms
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="content">Post Content</Label>
                  <Textarea id="content" placeholder="What's happening?" className="min-h-[100px]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Platforms</Label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <Switch id="linkedin" />
                        <Label htmlFor="linkedin">LinkedIn</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="twitter" />
                        <Label htmlFor="twitter">Twitter</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="facebook" />
                        <Label htmlFor="facebook">Facebook</Label>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label>Schedule</Label>
                    <div className="space-y-2 mt-2">
                      <Input type="date" />
                      <Input type="time" />
                    </div>
                  </div>
                </div>
                <div>
                  <Label htmlFor="hashtags">Hashtags</Label>
                  <Input id="hashtags" placeholder="#marketing #socialmedia #business" />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsSchedulePostOpen(false)}>
                    Save Draft
                  </Button>
                  <Button onClick={() => setIsSchedulePostOpen(false)}>
                    Schedule Post
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={isCreateCampaignOpen} onOpenChange={setIsCreateCampaignOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Campaign
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Create Email Campaign</DialogTitle>
                <DialogDescription>
                  Set up a new email marketing campaign
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="campaign-name">Campaign Name</Label>
                  <Input id="campaign-name" placeholder="Enter campaign name" />
                </div>
                <div>
                  <Label htmlFor="subject">Email Subject</Label>
                  <Input id="subject" placeholder="Enter email subject line" />
                </div>
                <div>
                  <Label htmlFor="audience">Target Audience</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select audience segment" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Subscribers</SelectItem>
                      <SelectItem value="new">New Users</SelectItem>
                      <SelectItem value="active">Active Users</SelectItem>
                      <SelectItem value="vip">VIP Customers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="type">Campaign Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select campaign type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newsletter">Newsletter</SelectItem>
                      <SelectItem value="promotional">Promotional</SelectItem>
                      <SelectItem value="announcement">Announcement</SelectItem>
                      <SelectItem value="automation">Automation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateCampaignOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsCreateCampaignOpen(false)}>
                    Create Campaign
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Marketing Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {marketingStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl">{stat.value}</p>
                    <p className="text-sm text-green-600 mt-1">
                      {stat.change} from last month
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

      <Tabs defaultValue="social" className="space-y-4">
        <TabsList>
          <TabsTrigger value="social">Social Media</TabsTrigger>
          <TabsTrigger value="email">Email Campaigns</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="ai-content">AI Content Generator</TabsTrigger>
        </TabsList>

        <TabsContent value="social" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Social Posts */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Posts</CardTitle>
                  <CardDescription>Your latest social media activity</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {socialPosts.map((post) => {
                    const PlatformIcon = getPlatformIcon(post.platform);
                    return (
                      <div key={post.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <PlatformIcon className="h-4 w-4 text-blue-600" />
                            <span className="text-sm text-gray-600">{post.platform}</span>
                            <Badge className={getStatusColor(post.status)}>
                              {post.status}
                            </Badge>
                          </div>
                          {post.publishDate && (
                            <div className="flex items-center text-xs text-gray-500">
                              <Clock className="h-3 w-3 mr-1" />
                              {post.publishDate}
                            </div>
                          )}
                        </div>
                        <p className="text-sm mb-3">{post.content}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {post.hashtags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          {post.status === 'Published' && (
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <span className="flex items-center">
                                <Heart className="h-3 w-3 mr-1" />
                                {post.engagement.likes}
                              </span>
                              <span className="flex items-center">
                                <MessageSquare className="h-3 w-3 mr-1" />
                                {post.engagement.comments}
                              </span>
                              <span className="flex items-center">
                                <Share2 className="h-3 w-3 mr-1" />
                                {post.engagement.shares}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>

            {/* Content Calendar */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Content Calendar</CardTitle>
                  <CardDescription>Upcoming scheduled posts</CardDescription>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                  />
                  <div className="mt-4 space-y-2">
                    <h4 className="text-sm">Today's Schedule</h4>
                    <div className="p-2 bg-blue-50 rounded text-xs">
                      <p>2:30 PM - Twitter post</p>
                      <p className="text-gray-600">Customer success story</p>
                    </div>
                    <div className="p-2 bg-green-50 rounded text-xs">
                      <p>4:00 PM - LinkedIn article</p>
                      <p className="text-gray-600">Industry insights</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="email" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Email Campaigns</CardTitle>
              <CardDescription>Manage your email marketing campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {emailCampaigns.map((campaign) => (
                  <div key={campaign.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-sm">{campaign.name}</h4>
                        <p className="text-xs text-gray-600 mt-1">{campaign.subject}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary">{campaign.type}</Badge>
                        <Badge className={getStatusColor(campaign.status)}>
                          {campaign.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                      <div className="text-center">
                        <p className="text-lg">{campaign.recipients.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Recipients</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg">{campaign.openRate}%</p>
                        <p className="text-xs text-gray-500">Open Rate</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg">{campaign.clickRate}%</p>
                        <p className="text-xs text-gray-500">Click Rate</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg">{campaign.sentDate || 'Not sent'}</p>
                        <p className="text-xs text-gray-500">Sent Date</p>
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
            {/* Social Media Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Social Media Performance</CardTitle>
                <CardDescription>Engagement across platforms</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={engagementData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="platform" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="reach" fill="#3b82f6" name="Reach" />
                    <Bar dataKey="engagement" fill="#10b981" name="Engagement" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Email Campaign Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Email Campaign Trends</CardTitle>
                <CardDescription>Monthly email performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={campaignPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="opens" stroke="#3b82f6" name="Opens" />
                    <Line type="monotone" dataKey="clicks" stroke="#10b981" name="Clicks" />
                    <Line type="monotone" dataKey="conversions" stroke="#f59e0b" name="Conversions" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Audience Segments */}
          <Card>
            <CardHeader>
              <CardTitle>Audience Segments</CardTitle>
              <CardDescription>Customer segmentation overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={audienceSegments}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="count"
                    >
                      {audienceSegments.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-4">
                  {audienceSegments.map((segment, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: segment.color }}
                        />
                        <span className="text-sm">{segment.name}</span>
                      </div>
                      <span className="text-sm">{segment.count.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Content Generator</CardTitle>
              <CardDescription>Generate marketing content with AI assistance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="content-type">Content Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select content type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="social-post">Social Media Post</SelectItem>
                        <SelectItem value="email-subject">Email Subject Line</SelectItem>
                        <SelectItem value="blog-outline">Blog Post Outline</SelectItem>
                        <SelectItem value="ad-copy">Ad Copy</SelectItem>
                        <SelectItem value="product-description">Product Description</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="topic">Topic/Keywords</Label>
                    <Input id="topic" placeholder="Enter topic or keywords" />
                  </div>
                  <div>
                    <Label htmlFor="tone">Tone of Voice</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select tone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="casual">Casual</SelectItem>
                        <SelectItem value="friendly">Friendly</SelectItem>
                        <SelectItem value="authoritative">Authoritative</SelectItem>
                        <SelectItem value="creative">Creative</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="target-audience">Target Audience</Label>
                    <Input id="target-audience" placeholder="e.g., Small business owners, Tech professionals" />
                  </div>
                  <Button className="w-full">
                    <Bot className="mr-2 h-4 w-4" />
                    Generate Content
                  </Button>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm">Generated Content</h3>
                  <div className="p-4 bg-gray-50 border border-dashed border-gray-300 rounded-lg min-h-[200px]">
                    <p className="text-sm text-gray-500 mb-4">
                      AI-generated content will appear here...
                    </p>
                    <div className="space-y-3">
                      <div className="p-3 bg-white border border-gray-200 rounded">
                        <p className="text-sm">
                          🚀 Boost your team's productivity with our all-in-one business platform! 
                          From project management to customer support, we've got you covered. 
                          #ProductivityHack #BusinessGrowth #SaaS
                        </p>
                      </div>
                      <div className="p-3 bg-white border border-gray-200 rounded">
                        <p className="text-sm">
                          Transform your business operations today! 💼 Our integrated platform 
                          streamlines workflows and enhances collaboration. Ready to scale? 
                          #BusinessTransformation #Efficiency
                        </p>
                      </div>
                      <div className="p-3 bg-white border border-gray-200 rounded">
                        <p className="text-sm">
                          Small business, big dreams? 🌟 Our platform grows with you, offering 
                          enterprise-level tools at startup-friendly prices. 
                          #SmallBusiness #Entrepreneurship #Growth
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" className="flex-1">
                      <FileText className="mr-2 h-4 w-4" />
                      Save to Drafts
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Send className="mr-2 h-4 w-4" />
                      Schedule Post
                    </Button>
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