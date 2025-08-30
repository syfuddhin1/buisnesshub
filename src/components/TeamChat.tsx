import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Switch } from './ui/switch';
import { ChannelList } from './chat/ChannelList';
import { MessageList } from './chat/MessageList';
import { MessageInput } from './chat/MessageInput';
import { channels, directMessages, messages, teamMembers } from './data/chatData';
import {
  Phone,
  Video,
  Settings,
  UserPlus,
  Users
} from 'lucide-react';

export function TeamChat() {
  const [selectedChannel, setSelectedChannel] = useState('general');
  const [message, setMessage] = useState('');
  const [isCreateChannelOpen, setIsCreateChannelOpen] = useState(false);

  const currentChannel = [...channels, ...directMessages].find(
    c => c.id === selectedChannel
  );

  const currentMessages = messages[selectedChannel] || [];

  const handleSendMessage = (messageText) => {
    // In a real app, this would send the message to the server
    console.log('Sending message:', messageText);
  };

  const handleReaction = (messageId, emoji) => {
    // In a real app, this would add/remove reactions
    console.log('Adding reaction:', messageId, emoji);
  };

  const handleFileUpload = () => {
    // In a real app, this would open file picker
    console.log('Opening file picker');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Team Chat</h1>
          <p className="text-gray-600">Collaborate with your team in real-time</p>
        </div>
      </div>

      <div className="h-[600px] border border-gray-200 rounded-lg bg-white flex">
        <ChannelList
          channels={channels}
          directMessages={directMessages}
          selectedChannel={selectedChannel}
          onChannelSelect={setSelectedChannel}
          onCreateChannel={() => setIsCreateChannelOpen(true)}
        />

        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="flex items-center">
                  #{currentChannel?.name || 'Select a channel'}
                </h3>
                {currentChannel?.description && (
                  <p className="text-sm text-gray-500">{currentChannel.description}</p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Video className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <UserPlus className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <MessageList 
            messages={currentMessages}
            onReaction={handleReaction}
          />

          <MessageInput
            message={message}
            setMessage={setMessage}
            onSendMessage={handleSendMessage}
            onFileUpload={handleFileUpload}
          />
        </div>

        {/* Team Members Sidebar */}
        <div className="w-64 border-l border-gray-200 p-4">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="h-4 w-4" />
            <h3>Team Members</h3>
          </div>
          <div className="space-y-2">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  member.status === 'online' ? 'bg-green-500' :
                  member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                }`} />
                <span className="text-sm">{member.name}</span>
                <span className="text-xs text-gray-500">{member.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Channel Dialog */}
      <Dialog open={isCreateChannelOpen} onOpenChange={setIsCreateChannelOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Channel</DialogTitle>
            <DialogDescription>
              Set up a new channel for team communication
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="channel-name">Channel Name</Label>
              <Input id="channel-name" placeholder="e.g., marketing-team" />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="What is this channel about?" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="private" />
              <Label htmlFor="private">Make this channel private</Label>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsCreateChannelOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsCreateChannelOpen(false)}>
                Create Channel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}