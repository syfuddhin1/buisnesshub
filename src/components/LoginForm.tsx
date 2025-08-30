import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Building2, Mail, Lock, User, Shield } from 'lucide-react';

interface LoginFormProps {
  onLogin: (userData: any) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const mockUsers = {
    'admin@company.com': {
      id: '1',
      name: 'Alex Thompson',
      email: 'admin@company.com',
      role: 'Owner',
      avatar: 'AT',
      company: 'TechCorp Solutions',
      preferences: {
        notifications: true,
        darkMode: false,
        language: 'en'
      }
    },
    'manager@company.com': {
      id: '2',
      name: 'Sarah Wilson',
      email: 'manager@company.com',
      role: 'Manager',
      avatar: 'SW',
      company: 'TechCorp Solutions',
      preferences: {
        notifications: true,
        darkMode: false,
        language: 'en'
      }
    },
    'member@company.com': {
      id: '3',
      name: 'Mike Johnson',
      email: 'member@company.com',
      role: 'Member',
      avatar: 'MJ',
      company: 'TechCorp Solutions',
      preferences: {
        notifications: true,
        darkMode: false,
        language: 'en'
      }
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const userData = mockUsers[email as keyof typeof mockUsers];
    if (userData && password === 'demo123') {
      onLogin(userData);
    } else {
      alert('Invalid credentials. Use admin@company.com, manager@company.com, or member@company.com with password: demo123');
    }

    setIsLoading(false);
  };

  const handleDemoLogin = (userType: string) => {
    const demoUsers = {
      owner: 'admin@company.com',
      manager: 'manager@company.com',
      member: 'member@company.com'
    };

    const email = demoUsers[userType as keyof typeof demoUsers];
    const userData = mockUsers[email as keyof typeof mockUsers];
    onLogin(userData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-600 rounded-lg p-3">
              <Building2 className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2>Welcome to BusinessHub</h2>
          <p className="text-gray-600">Your all-in-one business management platform</p>
        </div>

        <Tabs defaultValue="login" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Sign In</TabsTrigger>
            <TabsTrigger value="demo">Demo Access</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Sign in to your account</CardTitle>
                <CardDescription>
                  Enter your credentials to access your workspace
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </form>
                <div className="mt-4 text-center text-sm text-gray-600">
                  <p>Demo credentials:</p>
                  <p>Email: admin@company.com | Password: demo123</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="demo">
            <Card>
              <CardHeader>
                <CardTitle>Try Demo Access</CardTitle>
                <CardDescription>
                  Explore the platform with different user roles
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={() => handleDemoLogin('owner')}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Owner Access - Full permissions
                </Button>
                <Button
                  onClick={() => handleDemoLogin('manager')}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <User className="mr-2 h-4 w-4" />
                  Manager Access - Team management
                </Button>
                <Button
                  onClick={() => handleDemoLogin('member')}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <User className="mr-2 h-4 w-4" />
                  Member Access - Limited permissions
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}