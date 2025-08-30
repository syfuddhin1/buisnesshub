import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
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
  Cell,
  AreaChart,
  Area
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  Users,
  ShoppingCart,
  Clock,
  Target,
  Brain,
  Download,
  RefreshCw,
  Filter,
  Calendar,
  Lightbulb,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

export function BusinessInsights() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const kpiMetrics = [
    {
      title: 'Monthly Recurring Revenue',
      value: '$47,832',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      target: '$50,000',
      progress: 95.7
    },
    {
      title: 'Customer Acquisition Cost',
      value: '$142',
      change: '-8.2%',
      trend: 'down',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      target: '$120',
      progress: 84.5
    },
    {
      title: 'Customer Lifetime Value',
      value: '$2,847',
      change: '+15.3%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      target: '$3,000',
      progress: 94.9
    },
    {
      title: 'Churn Rate',
      value: '2.1%',
      change: '-0.5%',
      trend: 'down',
      icon: TrendingDown,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      target: '< 2%',
      progress: 95.0
    }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 42000, target: 45000, customers: 1200, churn: 180 },
    { month: 'Feb', revenue: 38000, target: 45000, customers: 1150, churn: 165 },
    { month: 'Mar', revenue: 44000, target: 45000, customers: 1280, churn: 190 },
    { month: 'Apr', revenue: 47000, target: 45000, customers: 1350, churn: 175 },
    { month: 'May', revenue: 49000, target: 50000, customers: 1420, churn: 155 },
    { month: 'Jun', revenue: 47832, target: 50000, customers: 1456, churn: 142 }
  ];

  const customerSegmentation = [
    { name: 'Enterprise', value: 234, revenue: 28400, color: '#8b5cf6' },
    { name: 'Small Business', value: 892, revenue: 12600, color: '#3b82f6' },
    { name: 'Startups', value: 456, revenue: 6800, color: '#10b981' },
    { name: 'Freelancers', value: 128, revenue: 1200, color: '#f59e0b' }
  ];

  const productUsage = [
    { feature: 'Project Management', usage: 89, satisfaction: 4.5 },
    { feature: 'Customer Support', usage: 76, satisfaction: 4.3 },
    { feature: 'Marketing Hub', usage: 67, satisfaction: 4.2 },
    { feature: 'Business Insights', usage: 45, satisfaction: 4.6 },
    { feature: 'Team Chat', usage: 92, satisfaction: 4.4 },
    { feature: 'File Management', usage: 73, satisfaction: 4.1 }
  ];

  const aiInsights = [
    {
      id: 1,
      type: 'opportunity',
      title: 'Revenue Growth Opportunity',
      description: 'Customer acquisition cost has decreased by 8.2% while customer lifetime value increased by 15.3%. Consider increasing marketing spend to accelerate growth.',
      impact: 'High',
      confidence: 87,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      action: 'Increase marketing budget by 25%'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Feature Adoption Alert',
      description: 'Business Insights module has only 45% adoption rate. Users who engage with this feature show 23% higher retention rates.',
      impact: 'Medium',
      confidence: 92,
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      action: 'Launch feature onboarding campaign'
    },
    {
      id: 3,
      type: 'prediction',
      title: 'Churn Risk Prediction',
      description: 'Based on usage patterns, 23 customers are at risk of churning in the next 30 days. Proactive outreach could retain 70% of them.',
      impact: 'High',
      confidence: 94,
      icon: Users,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      action: 'Initiate customer success outreach'
    },
    {
      id: 4,
      type: 'success',
      title: 'Customer Success Win',
      description: 'Enterprise segment shows strong growth with 15% increase in average contract value. Consider developing enterprise-specific features.',
      impact: 'Medium',
      confidence: 89,
      icon: CheckCircle2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      action: 'Develop enterprise roadmap'
    }
  ];

  const competitorAnalysis = [
    {
      competitor: 'Competitor A',
      marketShare: 32,
      pricing: '$99/month',
      strengths: ['Strong brand', 'Enterprise focus'],
      weaknesses: ['High price', 'Complex UI'],
      ourAdvantage: 'Better pricing and UX'
    },
    {
      competitor: 'Competitor B',
      marketShare: 28,
      pricing: '$79/month',
      strengths: ['Good integrations', 'Mobile app'],
      weaknesses: ['Limited features', 'Poor support'],
      ourAdvantage: 'More comprehensive platform'
    },
    {
      competitor: 'Competitor C',
      marketShare: 18,
      pricing: '$59/month',
      strengths: ['Low cost', 'Simple setup'],
      weaknesses: ['Basic features', 'No customization'],
      ourAdvantage: 'Advanced features at competitive price'
    }
  ];

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'bg-red-100 text-red-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Business Insights</h1>
          <p className="text-gray-600">AI-powered analytics and business intelligence</p>
        </div>
        <div className="flex space-x-2">
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh Data
          </Button>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? ArrowUpRight : ArrowDownRight;
          
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                  <div className="text-right">
                    <div className={`flex items-center ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      <TrendIcon className="h-4 w-4 mr-1" />
                      <span className="text-sm">{metric.change}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">{metric.title}</p>
                  <p className="text-2xl mb-2">{metric.value}</p>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Target: {metric.target}</span>
                      <span>{metric.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${metric.trend === 'up' ? 'bg-green-600' : 'bg-red-600'}`}
                        style={{ width: `${metric.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
          <TabsTrigger value="customers">Customer Analytics</TabsTrigger>
          <TabsTrigger value="products">Product Usage</TabsTrigger>
          <TabsTrigger value="competitors">Competitive Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue & Growth Trends</CardTitle>
                <CardDescription>Monthly performance vs targets</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#3b82f6" 
                      fill="#3b82f6" 
                      fillOpacity={0.3}
                      name="Revenue" 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="target" 
                      stroke="#ef4444" 
                      strokeDasharray="5 5"
                      name="Target"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Customer Acquisition */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Acquisition & Churn</CardTitle>
                <CardDescription>Customer growth metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="customers" stroke="#10b981" name="Total Customers" />
                    <Line type="monotone" dataKey="churn" stroke="#ef4444" name="Churned" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Customer Segmentation */}
          <Card>
            <CardHeader>
              <CardTitle>Customer Segmentation</CardTitle>
              <CardDescription>Revenue distribution by customer segment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={customerSegmentation}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {customerSegmentation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-4">
                  {customerSegmentation.map((segment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: segment.color }}
                        />
                        <div>
                          <p className="text-sm">{segment.name}</p>
                          <p className="text-xs text-gray-500">{segment.value} customers</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">${segment.revenue.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Monthly Revenue</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-insights" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="mr-2 h-5 w-5 text-purple-600" />
                AI-Powered Business Insights
              </CardTitle>
              <CardDescription>
                Machine learning insights and recommendations for your business
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiInsights.map((insight) => {
                  const Icon = insight.icon;
                  return (
                    <div key={insight.id} className={`p-4 border-l-4 rounded-lg ${insight.bgColor}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <Icon className={`h-5 w-5 mt-0.5 ${insight.color}`} />
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="text-sm">{insight.title}</h4>
                              <Badge className={getImpactColor(insight.impact)}>
                                {insight.impact} Impact
                              </Badge>
                              <Badge variant="outline">
                                {insight.confidence}% Confidence
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
                            <div className="flex items-center space-x-2">
                              <Lightbulb className="h-4 w-4 text-yellow-600" />
                              <span className="text-sm text-gray-700">Recommended: {insight.action}</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          Take Action
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Product Feature Usage</CardTitle>
              <CardDescription>Adoption rates and satisfaction scores</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {productUsage.map((feature, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm">{feature.feature}</h4>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                          Usage: {feature.usage}%
                        </span>
                        <span className="text-sm text-gray-600">
                          Satisfaction: {feature.satisfaction}/5
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Adoption Rate</span>
                        <span>{feature.usage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${feature.usage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="competitors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Competitive Analysis</CardTitle>
              <CardDescription>Market positioning and competitor insights</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {competitorAnalysis.map((competitor, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm">{competitor.competitor}</h4>
                      <div className="flex items-center space-x-4">
                        <Badge variant="outline">
                          {competitor.marketShare}% Market Share
                        </Badge>
                        <span className="text-sm text-gray-600">{competitor.pricing}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <h5 className="text-green-600 mb-1">Strengths</h5>
                        <ul className="text-gray-600 space-y-1">
                          {competitor.strengths.map((strength, i) => (
                            <li key={i}>• {strength}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="text-red-600 mb-1">Weaknesses</h5>
                        <ul className="text-gray-600 space-y-1">
                          {competitor.weaknesses.map((weakness, i) => (
                            <li key={i}>• {weakness}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="text-blue-600 mb-1">Our Advantage</h5>
                        <p className="text-gray-600">{competitor.ourAdvantage}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}