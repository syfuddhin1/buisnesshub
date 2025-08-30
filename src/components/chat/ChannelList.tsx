import React from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import {
  Hash,
  Lock,
  MessageSquare,
  Plus
} from 'lucide-react';

export function ChannelList({ 
  channels, 
  directMessages, 
  selectedChannel, 
  onChannelSelect, 
  onCreateChannel 
}) {
  return (
    <div className="w-64 border-r border-gray-200 bg-white">
      <div className="p-4 border-b border-gray-200">
        <h2 className="mb-4">Team Chat</h2>
        <Button onClick={onCreateChannel} className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          New Channel
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* Channels */}
          <div>
            <h3 className="text-sm text-gray-500 mb-2">Channels</h3>
            <div className="space-y-1">
              {channels.map((channel) => (
                <Button
                  key={channel.id}
                  variant={selectedChannel === channel.id ? 'secondary' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => onChannelSelect(channel.id)}
                >
                  {channel.type === 'private' ? (
                    <Lock className="mr-2 h-4 w-4" />
                  ) : (
                    <Hash className="mr-2 h-4 w-4" />
                  )}
                  {channel.name}
                  {channel.unread > 0 && (
                    <Badge variant="destructive" className="ml-auto">
                      {channel.unread}
                    </Badge>
                  )}
                </Button>
              ))}
            </div>
          </div>

          {/* Direct Messages */}
          <div>
            <h3 className="text-sm text-gray-500 mb-2">Direct Messages</h3>
            <div className="space-y-1">
              {directMessages.map((dm) => (
                <Button
                  key={dm.id}
                  variant={selectedChannel === dm.id ? 'secondary' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => onChannelSelect(dm.id)}
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  {dm.name}
                  {dm.unread > 0 && (
                    <Badge variant="destructive" className="ml-auto">
                      {dm.unread}
                    </Badge>
                  )}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}