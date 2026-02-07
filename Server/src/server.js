import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import esportsRoutes from './routes/esportsRoutes.js';
import { connectDB } from './config/db.js';
import { Team } from './models/Team.js';
import { Tournament } from './models/Tournament.js';
import { Match } from './models/Match.js';
import { teamsSeed, tournamentsSeed, matchesSeed } from './data/seedData.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', esportsRoutes);

const seedData = async () => {
  const [teamsCount, tournamentsCount, matchesCount] = await Promise.all([
    Team.countDocuments(),
    Tournament.countDocuments(),
    Match.countDocuments(),
  ]);

  if (!teamsCount) {
    await Team.insertMany(teamsSeed);
  }

  if (!tournamentsCount) {
    await Tournament.insertMany(tournamentsSeed);
  }

  if (!matchesCount) {
    await Match.insertMany(matchesSeed);
  }
};

const start = async () => {
  const dbConnected = await connectDB();

  if (dbConnected) {
    await seedData();
  }

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

start();
