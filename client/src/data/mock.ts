export interface User {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'plus';
  avatar: string;
}

export interface Subscore {
  id: string;
  name: string;
  value: string;
  unit: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  icon: string;
  color: 'primary' | 'success' | 'warning' | 'destructive';
  description: string;
}

export interface RecentSpin {
  id: string;
  album: string;
  artist: string;
  pressing: string;
  date: string;
  score: number;
  badge: string;
  badgeColor: 'success' | 'primary' | 'warning' | 'destructive';
  artwork?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  requirement: string;
  icon: string;
  unlocked: boolean;
  progress?: number;
  total?: number;
  color: 'success' | 'primary' | 'accent' | 'warning' | 'destructive';
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  totalPlays: number;
  avgScore: number;
  bestScore: number;
  bestRecord: string;
  verified?: boolean;
}

export interface CurrentRecord {
  id: string;
  title: string;
  artist: string;
  pressing: string;
  lastScore: number;
  avgScore: number;
  plays: number;
  artwork?: string;
}

export interface VinylWrapped {
  totalSpins: number;
  topArtist: string;
  highestScore: number;
  badgesEarned: number;
  improvementPercent: number;
}

// Mock Data
export const mockUser: User = {
  id: '1',
  name: 'Alex Chen',
  email: 'alex.chen@example.com',
  plan: 'free',
  avatar: 'AC'
};

export const mockSubscores: Subscore[] = [
  {
    id: '1',
    name: 'Wow & Flutter',
    value: '0.12',
    unit: '%',
    trend: 'up',
    trendValue: '+0.02',
    icon: 'trending-up',
    color: 'primary',
    description: 'Wow and flutter measurement'
  },
  {
    id: '2',
    name: 'SNR',
    value: '68',
    unit: 'dB',
    trend: 'up',
    trendValue: '+2dB',
    icon: 'volume-2',
    color: 'success',
    description: 'Signal to noise ratio'
  },
  {
    id: '3',
    name: 'FR Deviation',
    value: '±2.1',
    unit: 'dB',
    trend: 'down',
    trendValue: '-0.3dB',
    icon: 'activity',
    color: 'warning',
    description: 'Frequency response deviation'
  },
  {
    id: '4',
    name: 'Clicks/Pops',
    value: '3.2',
    unit: '/min',
    trend: 'up',
    trendValue: '-0.8',
    icon: 'alert-triangle',
    color: 'destructive',
    description: 'Clicks and pops per minute'
  },
  {
    id: '5',
    name: 'Stereo Balance',
    value: '0.2',
    unit: 'dB',
    trend: 'neutral',
    trendValue: '0.0',
    icon: 'balance-scale',
    color: 'primary',
    description: 'Left/right channel balance'
  },
  {
    id: '6',
    name: 'THD',
    value: '0.8',
    unit: '%',
    trend: 'down',
    trendValue: '+0.1%',
    icon: 'waves',
    color: 'destructive',
    description: 'Total harmonic distortion'
  }
];

export const mockRecentSpins: RecentSpin[] = [
  {
    id: '1',
    album: 'Abbey Road',
    artist: 'The Beatles',
    pressing: '2019 Remaster',
    date: '2 hours ago',
    score: 87,
    badge: 'Perfect Spin',
    badgeColor: 'success',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg'
  },
  {
    id: '2',
    album: 'Dark Side of the Moon',
    artist: 'Pink Floyd',
    pressing: '1973 Original',
    date: '1 day ago',
    score: 74,
    badge: 'Vintage',
    badgeColor: 'warning',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png'
  },
  {
    id: '3',
    album: 'Random Access Memories',
    artist: 'Daft Punk',
    pressing: '2013 First Press',
    date: '3 days ago',
    score: 92,
    badge: 'Audiophile',
    badgeColor: 'primary',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Random_Access_Memories.jpg'
  },
  {
    id: '4',
    album: 'Kind of Blue',
    artist: 'Miles Davis',
    pressing: '1959 Original',
    date: '1 week ago',
    score: 96,
    badge: 'Legendary',
    badgeColor: 'success',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/9/9c/MilesDavisKindofBlue.jpg'
  },
  {
    id: '5',
    album: 'Rumours',
    artist: 'Fleetwood Mac',
    pressing: '1977 First Press',
    date: '2 weeks ago',
    score: 82,
    badge: 'Classic',
    badgeColor: 'primary',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/f/fb/FMacRumours.PNG'
  }
];

export const mockBadges: Badge[] = [
  {
    id: '1',
    name: 'Perfect Pressing',
    description: 'Score 95+ on any record',
    requirement: 'Score 95+ on any record',
    icon: 'award',
    unlocked: true,
    color: 'success'
  },
  {
    id: '2',
    name: 'Quiet Groove',
    description: 'Achieve SNR > 70dB',
    requirement: 'Achieve SNR > 70dB',
    icon: 'volume-off',
    unlocked: true,
    color: 'accent'
  },
  {
    id: '3',
    name: 'Seven Day Streak',
    description: 'Listen daily for a week',
    requirement: 'Listen daily for a week',
    icon: 'calendar-check',
    unlocked: true,
    color: 'primary'
  },
  {
    id: '4',
    name: 'Vintage Collector',
    description: 'Analyze 10 pre-1980 records',
    requirement: 'Analyze 10 pre-1980 records',
    icon: 'disc-3',
    unlocked: false,
    progress: 6,
    total: 10,
    color: 'warning'
  },
  {
    id: '5',
    name: 'Speed Demon',
    description: 'Perfect wow & flutter (< 0.1%)',
    requirement: 'Perfect wow & flutter (< 0.1%)',
    icon: 'zap',
    unlocked: false,
    color: 'destructive'
  },
  {
    id: '6',
    name: 'Audiophile Elite',
    description: '100 hours of listening',
    requirement: '100 hours of listening',
    icon: 'headphones',
    unlocked: false,
    progress: 67,
    total: 100,
    color: 'primary'
  }
];

export const mockFriendsLeaderboard: LeaderboardEntry[] = [
  {
    id: '1',
    name: 'Alex Chen',
    avatar: 'AC',
    totalPlays: 1247,
    avgScore: 88.4,
    bestScore: 96,
    bestRecord: 'Kind of Blue'
  },
  {
    id: '2',
    name: 'Jordan Mills',
    avatar: 'JM',
    totalPlays: 892,
    avgScore: 85.7,
    bestScore: 94,
    bestRecord: 'Pet Sounds'
  },
  {
    id: '3',
    name: 'Sarah Thompson',
    avatar: 'ST',
    totalPlays: 654,
    avgScore: 83.2,
    bestScore: 91,
    bestRecord: 'Blue Note 1568'
  }
];

export const mockGlobalLeaderboard: LeaderboardEntry[] = [
  {
    id: '1',
    name: 'VinylMaster_Pro',
    avatar: 'VP',
    totalPlays: 15892,
    avgScore: 94.8,
    bestScore: 99,
    bestRecord: 'Blue Note Original',
    verified: true
  },
  {
    id: '2',
    name: 'AudioPhile_88',
    avatar: 'A8',
    totalPlays: 12456,
    avgScore: 93.1,
    bestScore: 98,
    bestRecord: 'Abbey Road MFSL'
  },
  {
    id: '3',
    name: 'GrooveGuru',
    avatar: 'GG',
    totalPlays: 10234,
    avgScore: 92.3,
    bestScore: 97,
    bestRecord: 'Dark Side 30th'
  }
];

export const mockCurrentRecord: CurrentRecord = {
  id: '1',
  title: 'Abbey Road',
  artist: 'The Beatles',
  pressing: '2019 Remaster',
  lastScore: 87,
  avgScore: 84.2,
  plays: 23,
  artwork: 'https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg'
};

export const mockVinylWrapped: VinylWrapped = {
  totalSpins: 1247,
  topArtist: 'The Beatles',
  highestScore: 96,
  badgesEarned: 8,
  improvementPercent: 12
};

export const mockCurrentScore = 87;
export const mockDeviceConnected = true;

// Mock chart data
export const mockFrequencyData = [
  { frequency: 20, deviation: 0.5 },
  { frequency: 50, deviation: 0.3 },
  { frequency: 100, deviation: 0.1 },
  { frequency: 200, deviation: -0.2 },
  { frequency: 500, deviation: 0.4 },
  { frequency: 1000, deviation: 0.0 },
  { frequency: 2000, deviation: -0.8 },
  { frequency: 5000, deviation: -1.5 },
  { frequency: 10000, deviation: -2.1 },
  { frequency: 20000, deviation: -3.2 }
];

export const mockClicksData = [
  { timeRange: '0-1m', clicks: 8, pops: 3 },
  { timeRange: '1-2m', clicks: 4, pops: 2 },
  { timeRange: '2-3m', clicks: 2, pops: 1 },
  { timeRange: '3-4m', clicks: 1, pops: 1 },
  { timeRange: '4-5m', clicks: 5, pops: 2 }
];

export const mockWowFlutterData = [
  { time: 0, value: 0.15 },
  { time: 30, value: 0.12 },
  { time: 60, value: 0.10 },
  { time: 90, value: 0.14 },
  { time: 120, value: 0.11 },
  { time: 150, value: 0.09 },
  { time: 180, value: 0.12 }
];

// Mock Collection and Wishlist Data
export interface CollectionItem {
  id: string;
  albumTitle: string;
  artist: string;
  pressing: string;
  score?: number;
  plays: number;
  artwork?: string;
  addedAt: string;
}

export interface WishlistItem {
  id: string;
  albumTitle: string;
  artist: string;
  pressing?: string;
  priority: 'low' | 'medium' | 'high';
  notes?: string;
  artwork?: string;
  addedAt: string;
}

export const mockCollection: CollectionItem[] = [
  {
    id: '1',
    albumTitle: 'Abbey Road',
    artist: 'The Beatles',
    pressing: '2019 Remaster',
    score: 87,
    plays: 23,
    artwork: 'https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg',
    addedAt: '2024-01-15'
  },
  {
    id: '2',
    albumTitle: 'Dark Side of the Moon',
    artist: 'Pink Floyd',
    pressing: '1973 Original',
    score: 74,
    plays: 18,
    artwork: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png',
    addedAt: '2024-01-10'
  },
  {
    id: '3',
    albumTitle: 'Random Access Memories',
    artist: 'Daft Punk',
    pressing: '2013 First Press',
    score: 92,
    plays: 15,
    artwork: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Random_Access_Memories.jpg',
    addedAt: '2024-01-08'
  },
  {
    id: '4',
    albumTitle: 'Kind of Blue',
    artist: 'Miles Davis',
    pressing: '1959 Original',
    score: 96,
    plays: 8,
    artwork: 'https://upload.wikimedia.org/wikipedia/en/9/9c/MilesDavisKindofBlue.jpg',
    addedAt: '2024-01-05'
  }
];

export const mockWishlist: WishlistItem[] = [
  {
    id: '1',
    albumTitle: 'Pet Sounds',
    artist: 'The Beach Boys',
    pressing: '1966 Mono Original',
    priority: 'high',
    notes: 'Looking for a clean original pressing',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/b/bb/PetSoundsCover.jpg',
    addedAt: '2024-01-20'
  },
  {
    id: '2',
    albumTitle: 'Rumours',
    artist: 'Fleetwood Mac',
    pressing: '1977 First Press',
    priority: 'medium',
    notes: 'Need to find a copy without surface noise',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/f/fb/FMacRumours.PNG',
    addedAt: '2024-01-18'
  },
  {
    id: '3',
    albumTitle: 'The Wall',
    artist: 'Pink Floyd',
    pressing: '1979 Original',
    priority: 'low',
    notes: '',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/1/13/PinkFloydWallCoverOriginalNoText.jpg',
    addedAt: '2024-01-12'
  }
];

// Mock comparison data for different pressings
export interface PressingComparison {
  albumTitle: string;
  artist: string;
  pressings: {
    id: string;
    name: string;
    score: number;
    wowFlutter: number;
    snr: number;
    frDeviation: number;
    clicksPops: number;
    stereoBalance: number;
    thd: number;
    plays: number;
    addedDate: string;
  }[];
  artwork?: string;
}

export const mockPressingComparisons: PressingComparison[] = [
  {
    albumTitle: 'Abbey Road',
    artist: 'The Beatles',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg',
    pressings: [
      {
        id: '1',
        name: '1969 Original UK',
        score: 74,
        wowFlutter: 0.15,
        snr: 65,
        frDeviation: 2.8,
        clicksPops: 4.2,
        stereoBalance: 0.3,
        thd: 1.1,
        plays: 12,
        addedDate: '2024-01-08'
      },
      {
        id: '2',
        name: '2019 Remaster',
        score: 87,
        wowFlutter: 0.09,
        snr: 72,
        frDeviation: 1.8,
        clicksPops: 1.5,
        stereoBalance: 0.1,
        thd: 0.6,
        plays: 23,
        addedDate: '2024-01-15'
      },
      {
        id: '3',
        name: 'MFSL Half-Speed',
        score: 91,
        wowFlutter: 0.06,
        snr: 78,
        frDeviation: 1.2,
        clicksPops: 0.8,
        stereoBalance: 0.05,
        thd: 0.4,
        plays: 5,
        addedDate: '2024-01-22'
      }
    ]
  }
];

export const getUserCollection = () => mockCollection;
export const getUserWishlist = () => mockWishlist;
export const getPressingComparison = (albumTitle: string) => 
  mockPressingComparisons.find(comp => comp.albumTitle === albumTitle);
