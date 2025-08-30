export const channels = [
  {
    id: 'general',
    name: 'general',
    type: 'public',
    description: 'General team discussions',
    members: 12,
    unread: 0,
    lastMessage: 'Great work on the project launch!',
    lastActivity: '2 min ago'
  },
  {
    id: 'dev-team',
    name: 'dev-team',
    type: 'public',
    description: 'Development team discussions',
    members: 6,
    unread: 3,
    lastMessage: 'The new API endpoints are ready for testing',
    lastActivity: '5 min ago'
  },
  {
    id: 'marketing',
    name: 'marketing',
    type: 'public',
    description: 'Marketing campaigns and strategies',
    members: 4,
    unread: 1,
    lastMessage: 'Campaign analytics looking good!',
    lastActivity: '1 hour ago'
  },
  {
    id: 'project-alpha',
    name: 'project-alpha',
    type: 'private',
    description: 'Private project discussions',
    members: 3,
    unread: 0,
    lastMessage: 'Updated the project timeline',
    lastActivity: '3 hours ago'
  }
];

export const directMessages = [
  {
    id: 'dm-sarah',
    name: 'Sarah Wilson',
    avatar: 'SW',
    status: 'online',
    unread: 2,
    lastMessage: 'Thanks for the quick review!',
    lastActivity: '10 min ago'
  },
  {
    id: 'dm-mike',
    name: 'Mike Johnson',
    avatar: 'MJ',
    status: 'away',
    unread: 0,
    lastMessage: 'Sure, I can help with that',
    lastActivity: '1 hour ago'
  }
];

export const messages = {
  'general': [
    {
      id: 1,
      user: 'Alex Thompson',
      avatar: 'AT',
      message: 'Great work on the project launch! The customer feedback has been overwhelmingly positive.',
      timestamp: '10:30 AM',
      reactions: [
        { emoji: '👏', count: 3, users: ['SW', 'MJ', 'AT'] },
        { emoji: '🚀', count: 2, users: ['SW', 'MJ'] }
      ]
    },
    {
      id: 2,
      user: 'Sarah Wilson',
      avatar: 'SW',
      message: 'Thanks! The design changes really made a difference. The user flow is much smoother now.',
      timestamp: '10:32 AM',
      reactions: []
    },
    {
      id: 3,
      user: 'Mike Johnson',
      avatar: 'MJ',
      message: 'The performance improvements are showing great results too. Page load times are down by 40%.',
      timestamp: '10:35 AM',
      reactions: [
        { emoji: '⚡', count: 2, users: ['AT', 'SW'] }
      ]
    }
  ],
  'dev-team': [
    {
      id: 4,
      user: 'Mike Johnson',
      avatar: 'MJ',
      message: 'The new API endpoints are ready for testing. I\'ve updated the documentation with all the changes.',
      timestamp: '9:45 AM',
      reactions: []
    },
    {
      id: 5,
      user: 'Sarah Wilson',
      avatar: 'SW',
      message: 'Perfect! I\'ll start integration testing this afternoon.',
      timestamp: '9:50 AM',
      reactions: []
    }
  ]
};

export const teamMembers = [
  {
    id: '1',
    name: 'Alex Thompson',
    avatar: 'AT',
    role: 'Owner',
    status: 'online'
  },
  {
    id: '2',
    name: 'Sarah Wilson',
    avatar: 'SW',
    role: 'Manager',
    status: 'online'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    avatar: 'MJ',
    role: 'Member',
    status: 'away'
  },
  {
    id: '4',
    name: 'Emily Davis',
    avatar: 'ED',
    role: 'Member',
    status: 'offline'
  }
];