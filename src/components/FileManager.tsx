import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Upload,
  Search,
  Filter,
  Grid,
  List,
  Folder,
  File,
  FileText,
  Image,
  Video,
  Download,
  Share2,
  MoreHorizontal,
  Star,
  Calendar,
  HardDrive
} from 'lucide-react';

export function FileManager() {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const storageStats = [
    {
      title: 'Used Storage',
      value: '2.4 GB',
      total: '10 GB',
      percentage: 24,
      color: 'bg-blue-600'
    },
    {
      title: 'Total Files',
      value: '1,247',
      change: '+23 this week',
      icon: File
    },
    {
      title: 'Shared Files',
      value: '89',
      change: '+5 this week',
      icon: Share2
    }
  ];

  const folders = [
    {
      id: 'all',
      name: 'All Files',
      count: 1247,
      icon: File
    },
    {
      id: 'projects',
      name: 'Projects',
      count: 342,
      icon: Folder
    },
    {
      id: 'marketing',
      name: 'Marketing',
      count: 156,
      icon: Folder
    },
    {
      id: 'documents',
      name: 'Documents',
      count: 234,
      icon: FileText
    },
    {
      id: 'images',
      name: 'Images',
      count: 445,
      icon: Image
    },
    {
      id: 'videos',
      name: 'Videos',
      count: 67,
      icon: Video
    },
    {
      id: 'starred',
      name: 'Starred',
      count: 23,
      icon: Star
    }
  ];

  const files = [
    {
      id: 1,
      name: 'Project Proposal Q2.pdf',
      type: 'document',
      size: '2.4 MB',
      modified: '2 hours ago',
      owner: 'Alex Thompson',
      ownerAvatar: 'AT',
      shared: true,
      starred: true
    },
    {
      id: 2,
      name: 'Marketing Campaign Assets',
      type: 'folder',
      size: '45 files',
      modified: '1 day ago',
      owner: 'Sarah Wilson',
      ownerAvatar: 'SW',
      shared: false,
      starred: false
    },
    {
      id: 3,
      name: 'User Interface Mockups.fig',
      type: 'design',
      size: '8.7 MB',
      modified: '3 days ago',
      owner: 'Sarah Wilson',
      ownerAvatar: 'SW',
      shared: true,
      starred: false
    },
    {
      id: 4,
      name: 'Team Photo 2024.jpg',
      type: 'image',
      size: '1.2 MB',
      modified: '1 week ago',
      owner: 'Mike Johnson',
      ownerAvatar: 'MJ',
      shared: false,
      starred: true
    },
    {
      id: 5,
      name: 'Product Demo Video.mp4',
      type: 'video',
      size: '156 MB',
      modified: '2 weeks ago',
      owner: 'Alex Thompson',
      ownerAvatar: 'AT',
      shared: true,
      starred: false
    },
    {
      id: 6,
      name: 'Financial Report Q1.xlsx',
      type: 'spreadsheet',
      size: '892 KB',
      modified: '1 month ago',
      owner: 'Alex Thompson',
      ownerAvatar: 'AT',
      shared: false,
      starred: false
    }
  ];

  const getFileIcon = (type) => {
    switch (type) {
      case 'folder': return Folder;
      case 'document': return FileText;
      case 'image': return Image;
      case 'video': return Video;
      case 'design': return Image;
      case 'spreadsheet': return FileText;
      default: return File;
    }
  };

  const FileGridItem = ({ file }) => {
    const Icon = getFileIcon(file.type);
    
    return (
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <Icon className="h-8 w-8 text-blue-600" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Star className="mr-2 h-4 w-4" />
                  {file.starred ? 'Unstar' : 'Star'}
                </DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <h4 className="text-sm mb-2 truncate">{file.name}</h4>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{file.size}</span>
            <span>{file.modified}</span>
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-1">
              <Avatar className="h-5 w-5">
                <AvatarFallback className="text-xs bg-indigo-100 text-indigo-700">
                  {file.ownerAvatar}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-gray-600">{file.owner}</span>
            </div>
            <div className="flex items-center space-x-1">
              {file.shared && <Share2 className="h-3 w-3 text-blue-500" />}
              {file.starred && <Star className="h-3 w-3 text-yellow-500 fill-current" />}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const FileListItem = ({ file }) => {
    const Icon = getFileIcon(file.type);
    
    return (
      <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-3 flex-1">
          <Icon className="h-5 w-5 text-blue-600" />
          <div className="flex-1 min-w-0">
            <h4 className="text-sm truncate">{file.name}</h4>
            <p className="text-xs text-gray-500">Modified {file.modified}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">{file.size}</span>
          <div className="flex items-center space-x-1">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs bg-indigo-100 text-indigo-700">
                {file.ownerAvatar}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="flex items-center space-x-1">
            {file.shared && <Share2 className="h-4 w-4 text-blue-500" />}
            {file.starred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Download className="mr-2 h-4 w-4" />
                Download
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Star className="mr-2 h-4 w-4" />
                {file.starred ? 'Unstar' : 'Star'}
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>File Manager</h1>
          <p className="text-gray-600">Organize and manage your team's files</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
            <DialogTrigger asChild>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                Upload Files
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Files</DialogTitle>
                <DialogDescription>
                  Choose files to upload to your workspace
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">Drag and drop files here, or click to browse</p>
                  <Button variant="outline">Browse Files</Button>
                </div>
                <div>
                  <Label htmlFor="folder">Upload to Folder</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select folder" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="projects">Projects</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="documents">Documents</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsUploadOpen(false)}>
                    Upload
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Storage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Storage Usage</p>
                <p className="text-2xl">{storageStats[0].value}</p>
                <p className="text-sm text-gray-500">of {storageStats[0].total}</p>
              </div>
              <HardDrive className="h-8 w-8 text-blue-600" />
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${storageStats[0].color}`}
                style={{ width: `${storageStats[0].percentage}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {storageStats.slice(1).map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl">{stat.value}</p>
                    <p className="text-sm text-gray-500">{stat.change}</p>
                  </div>
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Folder Sidebar */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Folders</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-1">
                {folders.map((folder) => {
                  const Icon = folder.icon;
                  return (
                    <Button
                      key={folder.id}
                      variant={selectedFolder === folder.id ? 'secondary' : 'ghost'}
                      className="w-full justify-start rounded-none"
                      onClick={() => setSelectedFolder(folder.id)}
                    >
                      <Icon className="mr-3 h-4 w-4" />
                      <span className="flex-1 text-left">{folder.name}</span>
                      <Badge variant="secondary">{folder.count}</Badge>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* File List */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Files</CardTitle>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search files..." className="pl-10 w-64" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                  <div className="flex border border-gray-200 rounded-md">
                    <Button
                      variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      className="rounded-r-none"
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                      className="rounded-l-none"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {files.map((file) => (
                    <FileGridItem key={file.id} file={file} />
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {files.map((file) => (
                    <FileListItem key={file.id} file={file} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}