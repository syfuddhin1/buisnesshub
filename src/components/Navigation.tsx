import React, { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Building2,
  LayoutDashboard,
  FolderKanban,
  Headphones,
  Megaphone,
  BarChart3,
  MessageSquare,
  Files,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  FileText,
  Video,
  Phone
} from 'lucide-react';

interface NavigationProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  user: any;
  onLogout: () => void;
}

export function Navigation({ currentView, setCurrentView, user, onLogout }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'support', label: 'Support', icon: Headphones, badge: '3' },
    { id: 'callcenter', label: 'Call Center', icon: Phone, badge: '2' },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'chat', label: 'Team Chat', icon: MessageSquare, badge: '5' },
    { id: 'meetings', label: 'Meetings', icon: Video },
    { id: 'files', label: 'Files', icon: Files },
  ];

  const NavItems = () => (
    <>
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        
        return (
          <Button
            key={item.id}
            variant={isActive ? 'secondary' : 'ghost'}
            className={`w-full justify-start ${isActive ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}
            onClick={() => {
              setCurrentView(item.id);
              setIsMobileMenuOpen(false);
            }}
          >
            <Icon className="mr-3 h-5 w-5" />
            {item.label}
            {item.badge && (
              <Badge variant="secondary" className="ml-auto bg-red-100 text-red-700">
                {item.badge}
              </Badge>
            )}
          </Button>
        );
      })}
    </>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="bg-indigo-600 rounded-lg p-2 mr-3">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl text-gray-900">BusinessHub</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Bell className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50">
          <div className="fixed inset-y-0 left-0 w-64 bg-white">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="bg-indigo-600 rounded-lg p-2 mr-3">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xl text-gray-900">BusinessHub</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <nav className="p-4 space-y-2">
              <NavItems />
            </nav>
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
              <UserProfileSection />
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 z-40">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center">
            <div className="bg-indigo-600 rounded-lg p-2 mr-3">
              <Building2 className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-gray-900">BusinessHub</h1>
              <p className="text-sm text-gray-500">{user?.company}</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          <NavItems />
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <UserProfileSection />
        </div>
      </div>
    </>
  );

  function UserProfileSection() {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="w-full justify-start p-2">
            <Avatar className="h-8 w-8 mr-3">
              <AvatarFallback className="bg-indigo-100 text-indigo-700">
                {user?.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-left">
              <p className="text-sm text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.role}</p>
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setCurrentView('profile')}>
            <Settings className="mr-2 h-4 w-4" />
            Profile Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
}