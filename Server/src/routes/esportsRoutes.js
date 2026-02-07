import express from 'express';
import { Team } from '../models/Team.js';
import { Tournament } from '../models/Tournament.js';
import { Match } from '../models/Match.js';
import { teamsSeed, tournamentsSeed, matchesSeed } from '../data/seedData.js';

const router = express.Router();

const withFallback = async (model, fallbackData) => {
  if (model.db.readyState !== 1) {
    return fallbackData;
  }

  const records = await model.find().sort({ createdAt: -1 }).lean();
  return records.length ? records : fallbackData;
};

router.get('/health', (_, res) => {
  res.json({ status: 'ok', service: 'esport-api' });
});

router.get('/teams', async (_, res) => {
  const teams = await withFallback(Team, teamsSeed);
  res.json(teams);
});

router.get('/tournaments', async (_, res) => {
  const tournaments = await withFallback(Tournament, tournamentsSeed);
  res.json(tournaments);
});

router.get('/matches', async (_, res) => {
  const matches = await withFallback(Match, matchesSeed);
  res.json(matches);
});

router.get('/dashboard', async (_, res) => {
  const [teams, tournaments, matches] = await Promise.all([
    withFallback(Team, teamsSeed),
    withFallback(Tournament, tournamentsSeed),
    withFallback(Match, matchesSeed),
  ]);

  const liveTournaments = tournaments.filter((tournament) => tournament.status === 'Live').length;

  res.json({
    stats: {
      totalTeams: teams.length,
      totalTournaments: tournaments.length,
      liveTournaments,
      scheduledMatches: matches.length,
    },
    teams,
    tournaments,
    matches,
  });
});

export default router;
