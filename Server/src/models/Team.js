import mongoose from 'mongoose';

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    game: { type: String, required: true },
    region: { type: String, required: true },
    ranking: { type: Number, required: true },
    wins: { type: Number, default: 0 },
    losses: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Team = mongoose.model('Team', teamSchema);
