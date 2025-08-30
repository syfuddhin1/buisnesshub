import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar } from './ui/calendar';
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
import { Checkbox } from './ui/checkbox';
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
  Download,
  Calendar as CalendarIcon,
  Filter,
  Share2,
  RefreshCw,
  FileText,
  Table,
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  Eye,
  Plus,
  Settings
} from 'lucide-react';

export function AdvancedReports() {
  const [selectedDateRange, setSelectedDateRange] = useState('30d');
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isCustomReportOpen, setIsCustomReportOpen] = useState(false);

  const reportTemplates = [
    {
      id: 'executive-summary',
      name: 'Executive Summary',
      description: 'High-level overview of business performance',
      category: 'Executive',
      lastGenerated: '2024-02-27',
      frequency: 'Weekly'
    },
    {
      id: 'sales-performance',
      name: 'Sales Performance',
      description: 'Detailed sales metrics and trends',
      category: 'Sales',
      lastGenerated: '2024-02-26',
      frequency: 'Daily'
    },
    {
      id: 'customer-analytics',
      name: 'Customer Analytics',
      description: 'Customer behavior and satisfaction metrics',
      category: 'Customer',
      lastGenerated: '2024-02-25',
      frequency: 'Weekly'
    },
    {
      id: 'financial-report',
      name: 'Financial Report',
      description: 'Revenue, expenses, and profitability analysis',
      category: 'Finance',
      lastGenerated: '2024-02-24',
      frequency: 'Monthly'
    }
  ];

  const performanceMetrics = [
    {
      title: 'Total Revenue',
      value: '$284,932',
      change: '+18.2%',
      period: 'Last 30 days',
      trend: 'up'
    },
    {
      title: 'Active Customers',
      value: '1,456',
      change: '+12.5%',
      period: 'Last 30 days',
      trend: 'up'
    },
    {
      title: 'Avg Response Time',
      value: '2.4h',
      change: '-15.3%',
      period: 'Last 30 days',
      trend: 'down'
    },
    {
      title: 'Conversion Rate',
      value: '3.8%',
      change: '+0.9%',
      period: 'Last 30 days',
      trend: 'up'
    }
  ];

  const revenueData = [
    { month: 'Jan', current: 42000, previous: 38000, forecast: 45000 },
    { month: 'Feb', current: 38000, previous: 35000, forecast: 41000 },
    { month: 'Mar', current: 44000, previous: 40000, forecast: 47000 },
    { month: 'Apr', current: 47000, previous: 42000, forecast: 50000 },
    { month: 'May', current: 49000, previous: 45000, forecast: 52000 },
    { month: 'Jun', current: 47832, previous: 46000, forecast: 51000 }
  ];

  const customerSegmentData = [
    { segment: 'Enterprise', revenue: 156000, customers: 89, avgValue: 1753 },
    { segment: 'SMB', revenue: 89000, customers: 342, avgValue: 260 },
    { segment: 'Startup', revenue: 34000, customers: 567, avgValue: 60 },
    { segment: 'Individual', revenue: 12000, customers: 234, avgValue: 51 }
  ];

  const departmentPerformance = [
    { department: 'Sales', target: 50000, actual: 47832, efficiency: 95.7 },
    { department: 'Marketing', target: 25000, actual: 28400, efficiency: 113.6 },
    { department: 'Support', target: 95, actual: 92.3, efficiency: 97.2 },
    { department: 'Development', target: 85, actual: 89.2, efficiency: 105.0 }
  ];

  const exportFormats = [
    { id: 'pdf', name: 'PDF Report', description: 'Formatted report with charts and tables' },
    { id: 'excel', name: 'Excel Workbook', description: 'Raw data with multiple sheets' },
    { id: 'csv', name: 'CSV Data', description: 'Comma-separated values for analysis' },
    { id: 'powerpoint', name: 'PowerPoint', description: 'Presentation-ready slides' }
  ];

  const handleExport = (format) => {
    console.log(`Exporting report in ${format} format`);
    setIsExportOpen(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Advanced Reports</h1>
          <p className="text-gray-600">Generate comprehensive business reports and analytics</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isCustomReportOpen} onOpenChange={setIsCustomReportOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Custom Report
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Create Custom Report</DialogTitle>
                <DialogDescription>
                  Build a custom report with specific metrics and filters
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="report-name">Report Name</Label>
                  <Input id="report-name" placeholder="Enter report name" />
                </div>
                <div>
                  <Label>Data Sources</Label>
                  <div className="space-y-2 mt-2">
                    {['Sales Data', 'Customer Data', 'Marketing Data', 'Support Data'].map((source) => (
                      <div key={source} className="flex items-center space-x-2">
                        <Checkbox id={source} />
                        <Label htmlFor={source}>{source}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <Label htmlFor="date-range">Date Range</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select date range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7d">Last 7 days</SelectItem>
                      <SelectItem value="30d">Last 30 days</SelectItem>
                      <SelectItem value="90d">Last 90 days</SelectItem>
                      <SelectItem value="1y">Last year</SelectItem>
                      <SelectItem value="custom">Custom range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCustomReportOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsCustomReportOpen(false)}>
                    Generate Report
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isExportOpen} onOpenChange={setIsExportOpen}>
            <DialogTrigger asChild>
              <Button>
                <Download className="mr-2 h-4 w-4" />
                Export Report
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Export Report</DialogTitle>
                <DialogDescription>
                  Choose the format for your report export
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                {exportFormats.map((format) => (
                  <div key={format.id} className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50" onClick={() => handleExport(format.id)}>
                    <h4 className="text-sm mb-1">{format.name}</h4>
                    <p className="text-xs text-gray-600">{format.description}</p>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm text-gray-600">{metric.title}</h3>
                <span className={`text-sm ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change}
                </span>
              </div>
              <p className="text-2xl mb-1">{metric.value}</p>
              <p className="text-xs text-gray-500">{metric.period}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="templates">Report Templates</TabsTrigger>
            <TabsTrigger value="analytics">Advanced Analytics</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
          </TabsList>
          
          <div className="flex items-center space-x-2">
            <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>Current vs Previous Period with Forecast</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                    <Area type="monotone" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} name="Current Period" />
                    <Line type="monotone" dataKey="previous" stroke="#9ca3af" strokeDasharray="5 5" name="Previous Period" />
                    <Line type="monotone" dataKey="forecast" stroke="#f59e0b" strokeDasharray="3 3" name="Forecast" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Customer Segments */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Segment Performance</CardTitle>
                <CardDescription>Revenue and customer count by segment</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={customerSegmentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="segment" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#3b82f6" name="Revenue ($)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Department Performance Table */}
          <Card>
            <CardHeader>
              <CardTitle>Department Performance</CardTitle>
              <CardDescription>Target vs actual performance by department</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left p-3">Department</th>
                      <th className="text-left p-3">Target</th>
                      <th className="text-left p-3">Actual</th>
                      <th className="text-left p-3">Efficiency</th>
                      <th className="text-left p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departmentPerformance.map((dept, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="p-3">{dept.department}</td>
                        <td className="p-3">{typeof dept.target === 'number' && dept.target > 1000 ? `$${dept.target.toLocaleString()}` : `${dept.target}%`}</td>
                        <td className="p-3">{typeof dept.actual === 'number' && dept.actual > 1000 ? `$${dept.actual.toLocaleString()}` : `${dept.actual}%`}</td>
                        <td className="p-3">{dept.efficiency}%</td>
                        <td className="p-3">
                          <Badge className={dept.efficiency >= 100 ? 'bg-green-100 text-green-700' : dept.efficiency >= 95 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}>
                            {dept.efficiency >= 100 ? 'Exceeding' : dept.efficiency >= 95 ? 'On Track' : 'Below Target'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Report Templates</CardTitle>
              <CardDescription>Pre-built reports for common business needs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reportTemplates.map((template) => (
                  <div key={template.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-sm mb-1">{template.name}</h4>
                        <p className="text-xs text-gray-600 mb-2">{template.description}</p>
                        <Badge variant="secondary">{template.category}</Badge>
                      </div>
                      <FileText className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                      <span>Last: {template.lastGenerated}</span>
                      <span>{template.frequency}</span>
                    </div>
                    <div className="flex space-x-2 mt-3">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Eye className="mr-1 h-3 w-3" />
                        Preview
                      </Button>
                      <Button size="sm" className="flex-1">
                        Generate
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Advanced Analytics Dashboard</CardTitle>
                <CardDescription>Interactive data exploration and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-8 text-center text-gray-500">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Advanced analytics dashboard would be displayed here</p>
                  <p className="text-sm">Interactive charts, filters, and drill-down capabilities</p>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Insights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="text-sm text-blue-900 mb-1">Top Insight</h4>
                    <p className="text-xs text-blue-800">Revenue growth accelerated by 25% in the last quarter</p>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="text-sm text-green-900 mb-1">Opportunity</h4>
                    <p className="text-xs text-green-800">Enterprise segment shows 40% higher lifetime value</p>
                  </div>
                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <h4 className="text-sm text-orange-900 mb-1">Alert</h4>
                    <p className="text-xs text-orange-800">Support response time increased by 15%</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Quality</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Completeness</span>
                      <span>94%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '94%' }} />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Accuracy</span>
                      <span>98%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '98%' }} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>Automated report generation and delivery</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportTemplates.map((template) => (
                  <div key={template.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h4 className="text-sm mb-1">{template.name}</h4>
                      <p className="text-xs text-gray-600">Frequency: {template.frequency}</p>
                      <p className="text-xs text-gray-500">Next delivery: Tomorrow 9:00 AM</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-100 text-green-700">Active</Badge>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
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