export type Artist = {
  id: string;
  artistName: string;
  bio: string;
  monthlyListeners: number;
  tracksUploaded: string[];
  profilePhotoURL: string;
};

export type Track = {
  id: string;
  artistID: string;
  artistName: string;
  title: string;
  genre: string;
  audioURL: string;
  coverArtURL: string;
  duration: number; // in seconds
  playCount: number;
};

export type Playlist = {
  id: string;
  ownerID: string;
  title: string;
  description: string;
  trackIDs: string[];
  isPublic: boolean;
  generativeCoverArtURL?: string;
  coverArtURL: string;
};

export const artists: Artist[] = [
  {
    id: 'artist1',
    artistName: 'Neon Dreams',
    bio: 'Fusing synth-pop with dreamy electronic vibes to create immersive soundscapes.',
    monthlyListeners: 120345,
    tracksUploaded: ['track1', 'track5'],
    profilePhotoURL: 'https://picsum.photos/seed/artist1/300/300',
  },
  {
    id: 'artist2',
    artistName: 'Crimson Tide',
    bio: 'Hard-hitting rock anthems with a modern twist. Known for their energetic live shows.',
    monthlyListeners: 89765,
    tracksUploaded: ['track3'],
    profilePhotoURL: 'https://picsum.photos/seed/artist2/300/300',
  },
  {
    id: 'artist3',
    artistName: 'Echoes of Earth',
    bio: 'Ambient and chillwave producer creating music for focus and relaxation.',
    monthlyListeners: 250112,
    tracksUploaded: ['track2', 'track4', 'track7', 'track8'],
    profilePhotoURL: 'https://picsum.photos/seed/artist3/300/300',
  },
  {
    id: 'artist4',
    artistName: 'Starlight Serenade',
    bio: 'Orchestral and cinematic scores that transport you to another world.',
    monthlyListeners: 55432,
    tracksUploaded: ['track6'],
    profilePhotoURL: 'https://picsum.photos/seed/artist4/300/300',
  },
];

export const tracks: Track[] = [
  {
    id: 'track1',
    artistID: 'artist1',
    artistName: 'Neon Dreams',
    title: 'Midnight Drive',
    genre: 'Synth-pop',
    audioURL: '/audio/placeholder.mp3',
    coverArtURL: 'https://picsum.photos/seed/track1/400/400',
    duration: 210, // 3:30
    playCount: 1234567,
  },
  {
    id: 'track2',
    artistID: 'artist3',
    artistName: 'Echoes of Earth',
    title: 'Ocean\'s Breath',
    genre: 'Ambient',
    audioURL: '/audio/placeholder.mp3',
    coverArtURL: 'https://picsum.photos/seed/track2/400/400',
    duration: 320, // 5:20
    playCount: 2345678,
  },
  {
    id: 'track3',
    artistID: 'artist2',
    artistName: 'Crimson Tide',
    title: 'City Lights',
    genre: 'Rock',
    audioURL: '/audio/placeholder.mp3',
    coverArtURL: 'https://picsum.photos/seed/track3/400/400',
    duration: 185, // 3:05
    playCount: 987654,
  },
  {
    id: 'track4',
    artistID: 'artist3',
    artistName: 'Echoes of Earth',
    title: 'Forest Lullaby',
    genre: 'Chillwave',
    audioURL: '/audio/placeholder.mp3',
    coverArtURL: 'https://picsum.photos/seed/track4/400/400',
    duration: 280, // 4:40
    playCount: 1543210,
  },
  {
    id: 'track5',
    artistID: 'artist1',
    artistName: 'Neon Dreams',
    title: 'Retrograde',
    genre: 'Electronic',
    audioURL: '/audio/placeholder.mp3',
    coverArtURL: 'https://picsum.photos/seed/track5/400/400',
    duration: 245, // 4:05
    playCount: 876543,
  },
  {
    id: 'track6',
    artistID: 'artist4',
    artistName: 'Starlight Serenade',
    title: 'Solar Flare',
    genre: 'Cinematic',
    audioURL: '/audio/placeholder.mp3',
    coverArtURL: 'https://picsum.photos/seed/track6/400/400',
    duration: 410, // 6:50
    playCount: 456789,
  },
  {
    id: 'track7',
    artistID: 'artist3',
    artistName: 'Echoes of Earth',
    title: 'Lost in Thought',
    genre: 'Ambient',
    audioURL: '/audio/placeholder.mp3',
    coverArtURL: 'https://picsum.photos/seed/track7/400/400',
    duration: 330, // 5:30
    playCount: 3456789,
  },
  {
    id: 'track8',
    artistID: 'artist3',
    artistName: 'Echoes of Earth',
    title: 'Morning Coffee',
    genre: 'Lo-fi',
    audioURL: '/audio/placeholder.mp3',
    coverArtURL: 'https://picsum.photos/seed/track8/400/400',
    duration: 150, // 2:30
    playCount: 4567890,
  },
];

export const playlists: Playlist[] = [
  {
    id: 'playlist1',
    ownerID: 'user1',
    title: 'Coding Session',
    description: 'Deep focus electronic and ambient music for programming.',
    trackIDs: ['track2', 'track4', 'track5', 'track7'],
    isPublic: true,
    coverArtURL: 'https://picsum.photos/seed/playlist1/400/400',
  },
  {
    id: 'playlist2',
    ownerID: 'user1',
    title: 'Late Night Vibes',
    description: 'Chill tracks for winding down after a long day.',
    trackIDs: ['track1', 'track7', 'track8'],
    isPublic: true,
    coverArtURL: 'https://picsum.photos/seed/playlist2/400/400',
  },
  {
    id: 'playlist3',
    ownerID: 'user1',
    title: 'Workout Beats',
    description: 'High-energy tracks to keep you motivated.',
    trackIDs: ['track3', 'track5'],
    isPublic: false,
    coverArtURL: 'https://picsum.photos/seed/playlist3/400/400',
  },
];

export function getTrackById(id: string) {
  return tracks.find(track => track.id === id);
}

export function getArtistById(id: string) {
    return artists.find(artist => artist.id === id);
}

export function getPlaylistById(id: string) {
    return playlists.find(playlist => playlist.id === id);
}
