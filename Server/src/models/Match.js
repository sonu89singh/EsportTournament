import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema(
  {
    game: { type: String, required: true },
    teamA: { type: String, required: true },
    teamB: { type: String, required: true },
    dateTime: { type: String, required: true },
    bestOf: { type: Number, default: 3 },
    stage: { type: String, required: true },
    streamUrl: { type: String, required: true },
  },
  { timestamps: true }
);

export const Match = mongoose.model('Match', matchSchema);
