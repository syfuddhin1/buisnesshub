import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Calendar,
  Clock,
  Flag,
  User,
  Play,
  Pause,
  Square,
  BarChart3
} from 'lucide-react';

export function ProjectManagement() {
  const [selectedProject, setSelectedProject] = useState('website-redesign');
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [activeTimer, setActiveTimer] = useState(null);

  const projects = [
    {
      id: 'website-redesign',
      name: 'Website Redesign',
      description: 'Complete overhaul of company website',
      status: 'Active',
      progress: 65,
      dueDate: '2024-03-15',
      team: ['AT', 'SW', 'MJ'],
      priority: 'High'
    },
    {
      id: 'mobile-app',
      name: 'Mobile App Development',
      description: 'Native iOS and Android app',
      status: 'Active',
      progress: 30,
      dueDate: '2024-04-30',
      team: ['SW', 'MJ'],
      priority: 'Medium'
    },
    {
      id: 'marketing-campaign',
      name: 'Q2 Marketing Campaign',
      description: 'Social media and email marketing',
      status: 'Planning',
      progress: 15,
      dueDate: '2024-03-01',
      team: ['AT'],
      priority: 'High'
    }
  ];

  const kanbanColumns = [
    {
      id: 'todo',
      title: 'To Do',
      count: 8,
      color: 'bg-gray-100 border-gray-200'
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      count: 5,
      color: 'bg-blue-50 border-blue-200'
    },
    {
      id: 'review',
      title: 'Review',
      count: 3,
      color: 'bg-yellow-50 border-yellow-200'
    },
    {
      id: 'done',
      title: 'Done',
      count: 12,
      color: 'bg-green-50 border-green-200'
    }
  ];

  const tasks = {
    'todo': [
      {
        id: 1,
        title: 'Design homepage wireframes',
        description: 'Create wireframes for the new homepage layout',
        assignee: 'SW',
        priority: 'High',
        timeEstimate: '4h',
        tags: ['Design', 'UX'],
        dueDate: '2024-02-28'
      },
      {
        id: 2,
        title: 'Set up development environment',
        description: 'Configure local development setup',
        assignee: 'MJ',
        priority: 'Medium',
        timeEstimate: '2h',
        tags: ['Development'],
        dueDate: '2024-02-29'
      }
    ],
    'in-progress': [
      {
        id: 3,
        title: 'Implement user authentication',
        description: 'Build login and registration functionality',
        assignee: 'MJ',
        priority: 'High',
        timeEstimate: '8h',
        timeSpent: '4h',
        tags: ['Development', 'Backend'],
        dueDate: '2024-03-02'
      },
      {
        id: 4,
        title: 'Create brand guidelines',
        description: 'Establish color palette and typography',
        assignee: 'SW',
        priority: 'Medium',
        timeEstimate: '6h',
        timeSpent: '2h',
        tags: ['Design', 'Branding'],
        dueDate: '2024-03-01'
      }
    ],
    'review': [
      {
        id: 5,
        title: 'Content strategy document',
        description: 'Review and approve content strategy',
        assignee: 'AT',
        priority: 'Medium',
        timeEstimate: '3h',
        timeSpent: '3h',
        tags: ['Content', 'Strategy'],
        dueDate: '2024-02-27'
      }
    ],
    'done': [
      {
        id: 6,
        title: 'Project kickoff meeting',
        description: 'Initial project planning and team alignment',
        assignee: 'AT',
        priority: 'High',
        timeEstimate: '2h',
        timeSpent: '2h',
        tags: ['Planning'],
        completedDate: '2024-02-20'
      }
    ]
  };

  const timeEntries = [
    {
      id: 1,
      task: 'Implement user authentication',
      user: 'Mike Johnson',
      date: '2024-02-27',
      duration: '2h 30m',
      description: 'Worked on login form validation'
    },
    {
      id: 2,
      task: 'Create brand guidelines',
      user: 'Sarah Wilson',
      date: '2024-02-27',
      duration: '1h 45m',
      description: 'Color palette research and selection'
    },
    {
      id: 3,
      task: 'Content strategy document',
      user: 'Alex Thompson',
      date: '2024-02-26',
      duration: '3h 15m',
      description: 'Completed first draft of content strategy'
    }
  ];

  const handleStartTimer = (taskId) => {
    setActiveTimer(taskId);
  };

  const handleStopTimer = () => {
    setActiveTimer(null);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const TaskCard = ({ task, columnId }) => (
    <Card className="mb-3 cursor-pointer hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-sm">{task.title}</h4>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-6 w-6 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Edit Task</DropdownMenuItem>
              <DropdownMenuItem>Assign to</DropdownMenuItem>
              <DropdownMenuItem>Move to</DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <p className="text-xs text-gray-600 mb-3">{task.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {task.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs bg-indigo-100 text-indigo-700">
                {task.assignee}
              </AvatarFallback>
            </Avatar>
            <Badge className={`text-xs border ${getPriorityColor(task.priority)}`}>
              <Flag className="h-3 w-3 mr-1" />
              {task.priority}
            </Badge>
          </div>
          
          <div className="flex items-center space-x-1">
            {columnId === 'in-progress' && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={() => activeTimer === task.id ? handleStopTimer() : handleStartTimer(task.id)}
              >
                {activeTimer === task.id ? (
                  <Pause className="h-3 w-3 text-red-500" />
                ) : (
                  <Play className="h-3 w-3 text-green-500" />
                )}
              </Button>
            )}
            <span className="text-xs text-gray-500 flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              {task.timeSpent ? `${task.timeSpent}/${task.timeEstimate}` : task.timeEstimate}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Project Management</h1>
          <p className="text-gray-600">Manage your projects and tasks efficiently</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isCreateTaskOpen} onOpenChange={setIsCreateTaskOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
                <DialogDescription>
                  Add a new task to your project board
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Task Title</Label>
                  <Input id="title" placeholder="Enter task title" />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Task description" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="assignee">Assignee</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select assignee" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="at">Alex Thompson</SelectItem>
                        <SelectItem value="sw">Sarah Wilson</SelectItem>
                        <SelectItem value="mj">Mike Johnson</SelectItem>
                      </SelectContent>
                    </Select>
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
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateTaskOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsCreateTaskOpen(false)}>
                    Create Task
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Project Selection */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Select value={selectedProject} onValueChange={setSelectedProject}>
            <SelectTrigger className="w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {projects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary">
              {projects.find(p => p.id === selectedProject)?.status}
            </Badge>
            <span className="text-sm text-gray-500">
              {projects.find(p => p.id === selectedProject)?.progress}% Complete
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input placeholder="Search tasks..." className="pl-10 w-64" />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
        </div>
      </div>

      <Tabs defaultValue="board" className="space-y-4">
        <TabsList>
          <TabsTrigger value="board">Board View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="time-tracking">Time Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="board" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kanbanColumns.map((column) => (
              <div key={column.id} className="space-y-4">
                <div className={`p-4 rounded-lg border-2 border-dashed ${column.color}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm">{column.title}</h3>
                    <Badge variant="secondary">{column.count}</Badge>
                  </div>
                  <div className="space-y-3">
                    {tasks[column.id]?.map((task) => (
                      <TaskCard key={task.id} task={task} columnId={column.id} />
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full mt-3 border-2 border-dashed border-gray-300">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Task
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="time-tracking" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Time Tracking</CardTitle>
              <CardDescription>Track time spent on tasks and projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Today</p>
                          <p className="text-2xl">7h 45m</p>
                        </div>
                        <Clock className="h-8 w-8 text-blue-500" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">This Week</p>
                          <p className="text-2xl">38h 20m</p>
                        </div>
                        <BarChart3 className="h-8 w-8 text-green-500" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">This Month</p>
                          <p className="text-2xl">156h 30m</p>
                        </div>
                        <Calendar className="h-8 w-8 text-purple-500" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-3">
                  <h3>Recent Time Entries</h3>
                  {timeEntries.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <h4 className="text-sm">{entry.task}</h4>
                        <p className="text-xs text-gray-500">{entry.description}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {entry.user} • {entry.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">{entry.duration}</p>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Tasks</CardTitle>
              <CardDescription>List view of all project tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {Object.entries(tasks).flatMap(([status, taskList]) =>
                  taskList.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" className="rounded" />
                        <div>
                          <h4 className="text-sm">{task.title}</h4>
                          <p className="text-xs text-gray-500">{task.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`text-xs ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </Badge>
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {task.assignee}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-gray-500">{task.dueDate}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Project Timeline</CardTitle>
              <CardDescription>Gantt chart view of project tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-8 text-center text-gray-500">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Gantt chart visualization would be displayed here</p>
                <p className="text-sm">Timeline view with task dependencies and milestones</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}