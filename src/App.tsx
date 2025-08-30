import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { ProjectManagement } from './components/ProjectManagement';
import { CustomerSupport } from './components/CustomerSupport';
import { MarketingHub } from './components/MarketingHub';
import { BusinessInsights } from './components/BusinessInsights';
import { TeamChat } from './components/TeamChat';
import { FileManager } from './components/FileManager';
import { UserProfile } from './components/UserProfile';
import { LoginForm } from './components/LoginForm';
import { AdvancedReports } from './components/AdvancedReports';
import { VideoConferencing } from './components/VideoConferencing';
import { CallCenter } from './components/CallCenter';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setCurrentView('dashboard');
  };

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'projects':
        return <ProjectManagement />;
      case 'support':
        return <CustomerSupport />;
      case 'marketing':
        return <MarketingHub />;
      case 'insights':
        return <BusinessInsights />;
      case 'reports':
        return <AdvancedReports />;
      case 'chat':
        return <TeamChat />;
      case 'meetings':
        return <VideoConferencing user={user} />;
      case 'callcenter':
        return <CallCenter user={user} />;
      case 'files':
        return <FileManager />;
      case 'profile':
        return <UserProfile user={user} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        user={user}
        onLogout={handleLogout}
      />
      <main className="lg:ml-64">
        {renderCurrentView()}
      </main>
    </div>
  );
}