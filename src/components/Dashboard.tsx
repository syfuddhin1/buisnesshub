import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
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
  TrendingUp,
  TrendingDown,
  Users,
  FolderKanban,
  Headphones,
  Megaphone,
  DollarSign,
  Clock,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Calendar
} from 'lucide-react';

export function Dashboard() {
  const kpiData = [
    {
      title: 'Monthly Revenue',
      value: '$47,832',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Active Projects',
      value: '23',
      change: '+3',
      trend: 'up',
      icon: FolderKanban,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Support Tickets',
      value: '142',
      change: '-8.2%',
      trend: 'down',
      icon: Headphones,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Team Members',
      value: '48',
      change: '+6',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 42000, target: 45000 },
    { month: 'Feb', revenue: 38000, target: 45000 },
    { month: 'Mar', revenue: 44000, target: 45000 },
    { month: 'Apr', revenue: 47000, target: 45000 },
    { month: 'May', revenue: 49000, target: 50000 },
    { month: 'Jun', revenue: 47832, target: 50000 }
  ];

  const taskDistribution = [
    { name: 'Completed', value: 142, color: '#10b981' },
    { name: 'In Progress', value: 87, color: '#f59e0b' },
    { name: 'To Do', value: 54, color: '#6b7280' },
    { name: 'Review', value: 23, color: '#8b5cf6' }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'project',
      message: 'New project "Website Redesign" created',
      user: 'Sarah Wilson',
      time: '2 hours ago',
      icon: FolderKanban,
      color: 'text-blue-600'
    },
    {
      id: 2,
      type: 'support',
      message: 'Support ticket #1247 resolved',
      user: 'Mike Johnson',
      time: '4 hours ago',
      icon: CheckCircle2,
      color: 'text-green-600'
    },
    {
      id: 3,
      type: 'marketing',
      message: 'Email campaign "Summer Sale" sent to 2,847 subscribers',
      user: 'Alex Thompson',
      time: '6 hours ago',
      icon: Megaphone,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'chat',
      message: 'New message in #general channel',
      user: 'Team',
      time: '8 hours ago',
      icon: MessageSquare,
      color: 'text-orange-600'
    }
  ];

  const upcomingTasks = [
    {
      id: 1,
      title: 'Review marketing campaign proposals',
      project: 'Q2 Marketing',
      dueDate: 'Today, 3:00 PM',
      priority: 'High',
      assignee: 'Sarah Wilson'
    },
    {
      id: 2,
      title: 'Update customer documentation',
      project: 'Product Update',
      dueDate: 'Tomorrow, 10:00 AM',
      priority: 'Medium',
      assignee: 'Mike Johnson'
    },
    {
      id: 3,
      title: 'Prepare monthly report',
      project: 'Business Analytics',
      dueDate: 'Friday, 2:00 PM',
      priority: 'High',
      assignee: 'Alex Thompson'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your business.</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            This Month
          </Button>
          <Button>
            View Reports
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const TrendIcon = kpi.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{kpi.title}</p>
                    <p className="text-2xl">{kpi.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendIcon className={`h-4 w-4 mr-1 ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                      <span className={`text-sm ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {kpi.change}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">vs last month</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                    <Icon className={`h-6 w-6 ${kpi.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue vs target</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Bar dataKey="revenue" fill="#6366f1" name="Revenue" />
                <Bar dataKey="target" fill="#e5e7eb" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Task Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Task Distribution</CardTitle>
            <CardDescription>Current status of all tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={taskDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {taskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {taskDistribution.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-600">
                    {item.name}: {item.value}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest updates from your team</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg bg-gray-100`}>
                      <Icon className={`h-4 w-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500">
                        by {activity.user} • {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Activities
            </Button>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
            <CardDescription>Tasks requiring your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm">{task.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">{task.project}</p>
                      <div className="flex items-center mt-2 space-x-2">
                        <Badge 
                          variant={task.priority === 'High' ? 'destructive' : 'secondary'}
                        >
                          {task.priority}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          <Clock className="inline h-3 w-3 mr-1" />
                          {task.dueDate}
                        </span>
                      </div>
                    </div>
                    {task.priority === 'High' && (
                      <AlertCircle className="h-4 w-4 text-red-500 mt-1" />
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Tasks
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}