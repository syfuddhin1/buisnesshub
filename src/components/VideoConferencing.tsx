import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Calendar } from './ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Monitor,
  Phone,
  PhoneOff,
  Users,
  Calendar as CalendarIcon,
  Clock,
  Plus,
  Settings,
  Circle,
  Square,
  Play,
  Download,
  Share2,
  Copy,
  MessageSquare,
  Hand,
  Grid3x3,
  Maximize2,
  FileText
} from 'lucide-react';

export function VideoConferencing({ user }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isScheduleMeetingOpen, setIsScheduleMeetingOpen] = useState(false);
  const [isMeetingActive, setIsMeetingActive] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const upcomingMeetings = [
    {
      id: 1,
      title: 'Weekly Team Standup',
      time: '10:00 AM - 10:30 AM',
      date: 'Today',
      participants: ['AT', 'SW', 'MJ', 'ED'],
      type: 'recurring',
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'Project Review with Client',
      time: '2:00 PM - 3:00 PM',
      date: 'Today',
      participants: ['AT', 'SW'],
      type: 'external',
      status: 'upcoming'
    },
    {
      id: 3,
      title: 'Q1 Planning Session',
      time: '9:00 AM - 11:00 AM',
      date: 'Tomorrow',
      participants: ['AT', 'SW', 'MJ', 'ED', 'BM'],
      type: 'internal',
      status: 'scheduled'
    }
  ];

  const recentMeetings = [
    {
      id: 4,
      title: 'Sprint Planning',
      duration: '45 minutes',
      date: 'Yesterday',
      participants: 5,
      hasRecording: true,
      hasTranscript: true
    },
    {
      id: 5,
      title: 'Client Onboarding',
      duration: '30 minutes',
      date: 'Feb 25',
      participants: 3,
      hasRecording: true,
      hasTranscript: false
    },
    {
      id: 6,
      title: 'Design Review',
      duration: '60 minutes',
      date: 'Feb 24',
      participants: 4,
      hasRecording: false,
      hasTranscript: true
    }
  ];

  const meetingParticipants = [
    { name: 'Alex Thompson', avatar: 'AT', status: 'speaking', isHost: true },
    { name: 'Sarah Wilson', avatar: 'SW', status: 'muted', isHost: false },
    { name: 'Mike Johnson', avatar: 'MJ', status: 'active', isHost: false },
    { name: 'Emily Davis', avatar: 'ED', status: 'away', isHost: false }
  ];

  const handleJoinMeeting = (meetingId) => {
    setIsMeetingActive(true);
  };

  const handleLeaveMeeting = () => {
    setIsMeetingActive(false);
    setIsRecording(false);
    setIsScreenSharing(false);
  };

  const toggleVideo = () => setIsVideoEnabled(!isVideoEnabled);
  const toggleAudio = () => setIsAudioEnabled(!isAudioEnabled);
  const toggleScreenShare = () => setIsScreenSharing(!isScreenSharing);
  const toggleRecording = () => setIsRecording(!isRecording);

  if (isMeetingActive) {
    return (
      <div className="fixed inset-0 bg-gray-900 z-50">
        {/* Meeting Interface */}
        <div className="h-full flex flex-col">
          {/* Main Video Area */}
          <div className="flex-1 relative">
            <div className="h-full bg-gray-800 flex items-center justify-center">
              <div className="text-center text-white">
                <Video className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <p className="text-xl mb-2">Team Meeting in Progress</p>
                <p className="text-gray-400">Meeting with 4 participants</p>
              </div>
            </div>

            {/* Participants Grid */}
            <div className="absolute bottom-4 right-4 grid grid-cols-2 gap-2">
              {meetingParticipants.map((participant, index) => (
                <div key={index} className="w-32 h-24 bg-gray-700 rounded-lg relative">
                  <div className="h-full flex items-center justify-center">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-indigo-100 text-indigo-700">
                        {participant.avatar}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="absolute bottom-2 left-2 text-white text-xs">
                    {participant.name.split(' ')[0]}
                  </div>
                  {participant.status === 'speaking' && (
                    <div className="absolute top-2 left-2 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  )}
                  {participant.isHost && (
                    <div className="absolute top-2 right-2 text-yellow-500">
                      <Users className="h-3 w-3" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Meeting Controls */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-gray-800 rounded-full px-6 py-3 flex items-center space-x-4">
                <Button
                  variant={isAudioEnabled ? "secondary" : "destructive"}
                  size="sm"
                  className="rounded-full w-12 h-12"
                  onClick={toggleAudio}
                >
                  {isAudioEnabled ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                </Button>

                <Button
                  variant={isVideoEnabled ? "secondary" : "destructive"}
                  size="sm"
                  className="rounded-full w-12 h-12"
                  onClick={toggleVideo}
                >
                  {isVideoEnabled ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
                </Button>

                <Button
                  variant={isScreenSharing ? "default" : "secondary"}
                  size="sm"
                  className="rounded-full w-12 h-12"
                  onClick={toggleScreenShare}
                >
                  <Monitor className="h-5 w-5" />
                </Button>

                <Button
                  variant={isRecording ? "destructive" : "secondary"}
                  size="sm"
                  className="rounded-full w-12 h-12"
                  onClick={toggleRecording}
                >
                  {isRecording ? <Square className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-full w-12 h-12"
                >
                  <MessageSquare className="h-5 w-5" />
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-full w-12 h-12"
                >
                  <Hand className="h-5 w-5" />
                </Button>

                <Button
                  variant="destructive"
                  size="sm"
                  className="rounded-full w-12 h-12"
                  onClick={handleLeaveMeeting}
                >
                  <PhoneOff className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Recording Indicator */}
            {isRecording && (
              <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-sm">Recording</span>
              </div>
            )}

            {/* Meeting Info */}
            <div className="absolute top-4 right-4 text-white text-right">
              <p className="text-lg">Weekly Team Standup</p>
              <p className="text-sm text-gray-300">15:32 elapsed</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Video Conferencing</h1>
          <p className="text-gray-600">Schedule and join team meetings</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Video className="mr-2 h-4 w-4" />
            Quick Meeting
          </Button>
          <Dialog open={isScheduleMeetingOpen} onOpenChange={setIsScheduleMeetingOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Schedule Meeting
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Schedule New Meeting</DialogTitle>
                <DialogDescription>
                  Set up a new video conference for your team
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="meeting-title">Meeting Title</Label>
                  <Input id="meeting-title" placeholder="Enter meeting title" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" type="time" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="participants">Participants</Label>
                  <Input id="participants" placeholder="Enter email addresses separated by commas" />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsScheduleMeetingOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsScheduleMeetingOpen(false)}>
                    Schedule Meeting
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Meetings</TabsTrigger>
          <TabsTrigger value="recent">Recent Meetings</TabsTrigger>
          <TabsTrigger value="recordings">Recordings</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Today's Meetings</CardTitle>
                  <CardDescription>Your scheduled meetings for today</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingMeetings.filter(m => m.date === 'Today').map((meeting) => (
                    <div key={meeting.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-sm mb-1">{meeting.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                            <span className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {meeting.time}
                            </span>
                            <span className="flex items-center">
                              <Users className="h-3 w-3 mr-1" />
                              {meeting.participants.length} participants
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex -space-x-1">
                              {meeting.participants.slice(0, 4).map((participant, index) => (
                                <Avatar key={index} className="h-6 w-6 border-2 border-white">
                                  <AvatarFallback className="text-xs bg-indigo-100 text-indigo-700">
                                    {participant}
                                  </AvatarFallback>
                                </Avatar>
                              ))}
                              {meeting.participants.length > 4 && (
                                <div className="h-6 w-6 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                                  <span className="text-xs text-gray-600">+{meeting.participants.length - 4}</span>
                                </div>
                              )}
                            </div>
                            <Badge variant="secondary">{meeting.type}</Badge>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button size="sm" onClick={() => handleJoinMeeting(meeting.id)}>
                            <Video className="mr-2 h-4 w-4" />
                            Join
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="space-y-3">
                    <h3>Tomorrow's Meetings</h3>
                    {upcomingMeetings.filter(m => m.date === 'Tomorrow').map((meeting) => (
                      <div key={meeting.id} className="p-4 border border-gray-200 rounded-lg opacity-75">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm mb-1">{meeting.title}</h4>
                            <p className="text-sm text-gray-600">{meeting.time}</p>
                          </div>
                          <Badge variant="outline">{meeting.date}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Video className="mr-2 h-4 w-4" />
                    Start Instant Meeting
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    Schedule for Later
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Share2 className="mr-2 h-4 w-4" />
                    Join with ID
                  </Button>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Meeting Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-2xl">47</p>
                    <p className="text-sm text-gray-600">Meetings this month</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl">23h</p>
                    <p className="text-sm text-gray-600">Total meeting time</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl">4.8</p>
                    <p className="text-sm text-gray-600">Average rating</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Meetings</CardTitle>
              <CardDescription>Your past meetings and recordings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentMeetings.map((meeting) => (
                  <div key={meeting.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm mb-1">{meeting.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>{meeting.duration}</span>
                          <span>{meeting.participants} participants</span>
                          <span>{meeting.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {meeting.hasRecording && (
                          <Button variant="outline" size="sm">
                            <Play className="mr-2 h-4 w-4" />
                            Recording
                          </Button>
                        )}
                        {meeting.hasTranscript && (
                          <Button variant="outline" size="sm">
                            <FileText className="mr-2 h-4 w-4" />
                            Transcript
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recordings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Meeting Recordings</CardTitle>
              <CardDescription>Access and manage your meeting recordings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentMeetings.filter(m => m.hasRecording).map((meeting) => (
                  <div key={meeting.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="bg-gray-100 h-32 rounded-lg mb-3 flex items-center justify-center">
                      <Play className="h-8 w-8 text-gray-400" />
                    </div>
                    <h4 className="text-sm mb-1">{meeting.title}</h4>
                    <p className="text-xs text-gray-600 mb-2">{meeting.duration} • {meeting.date}</p>
                    <div className="flex space-x-1">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Play className="mr-1 h-3 w-3" />
                        Play
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Download className="mr-1 h-3 w-3" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Meeting Settings</CardTitle>
              <CardDescription>Configure your video conferencing preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3>Audio & Video</h3>
                <div className="space-y-3 mt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Join with video on by default</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Join with audio muted</span>
                    <input type="checkbox" className="rounded" />
                  </div>
                </div>
              </div>

              <div>
                <h3>Recording</h3>
                <div className="space-y-3 mt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Auto-record meetings</span>
                    <input type="checkbox" className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Save recordings to cloud</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </div>
              </div>

              <div>
                <h3>Notifications</h3>
                <div className="space-y-3 mt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Meeting reminders</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Email meeting summaries</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}