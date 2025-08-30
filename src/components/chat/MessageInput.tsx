import React from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  Paperclip,
  Smile,
  Send
} from 'lucide-react';

export function MessageInput({ 
  message, 
  setMessage, 
  onSendMessage, 
  onFileUpload 
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <div className="border-t border-gray-200 p-4">
      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        <Button type="button" variant="ghost" size="sm" onClick={onFileUpload}>
          <Paperclip className="h-4 w-4" />
        </Button>
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1"
        />
        <Button type="button" variant="ghost" size="sm">
          <Smile className="h-4 w-4" />
        </Button>
        <Button type="submit" size="sm">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}