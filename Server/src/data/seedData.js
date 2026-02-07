export const teamsSeed = [
  { name: 'Nova Titans', game: 'Valorant', region: 'NA', ranking: 1, wins: 18, losses: 4 },
  { name: 'Echo Reapers', game: 'CS2', region: 'EU', ranking: 2, wins: 16, losses: 6 },
  { name: 'Dragon Nexus', game: 'League of Legends', region: 'KR', ranking: 3, wins: 14, losses: 8 },
  { name: 'Velocity Five', game: 'Dota 2', region: 'SEA', ranking: 4, wins: 13, losses: 9 },
];

export const tournamentsSeed = [
  {
    title: 'World Clash Invitational',
    game: 'Valorant',
    prizePool: 500000,
    location: 'Berlin, Germany',
    startDate: '2026-01-12',
    endDate: '2026-01-20',
    status: 'Upcoming',
  },
  {
    title: 'Global Strike Masters',
    game: 'CS2',
    prizePool: 750000,
    location: 'Los Angeles, USA',
    startDate: '2025-12-01',
    endDate: '2025-12-10',
    status: 'Live',
  },
  {
    title: 'Legends Crown Finals',
    game: 'League of Legends',
    prizePool: 1200000,
    location: 'Seoul, South Korea',
    startDate: '2025-10-18',
    endDate: '2025-10-28',
    status: 'Completed',
  },
];

export const matchesSeed = [
  {
    game: 'Valorant',
    teamA: 'Nova Titans',
    teamB: 'Echo Reapers',
    dateTime: '2026-01-13 18:30 UTC',
    bestOf: 3,
    stage: 'Group Stage',
    streamUrl: 'https://www.twitch.tv',
  },
  {
    game: 'CS2',
    teamA: 'Echo Reapers',
    teamB: 'Velocity Five',
    dateTime: '2025-12-03 20:00 UTC',
    bestOf: 5,
    stage: 'Semi Final',
    streamUrl: 'https://www.youtube.com/live',
  },
  {
    game: 'League of Legends',
    teamA: 'Dragon Nexus',
    teamB: 'Nova Titans',
    dateTime: '2025-10-22 11:00 UTC',
    bestOf: 5,
    stage: 'Grand Final',
    streamUrl: 'https://www.twitch.tv',
  },
];
