import mongoose from 'mongoose';

const tournamentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    game: { type: String, required: true },
    prizePool: { type: Number, required: true },
    location: { type: String, required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    status: {
      type: String,
      enum: ['Upcoming', 'Live', 'Completed'],
      default: 'Upcoming',
    },
  },
  { timestamps: true }
);

export const Tournament = mongoose.model('Tournament', tournamentSchema);
