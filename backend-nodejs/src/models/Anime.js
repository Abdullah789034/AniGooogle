import mongoose from 'mongoose';


const AnimeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Anime name is required'],
      unique: true,
      trim: true,
      index: true,
    },
    underrated_score: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },
    image_url: {
      type: String,
      default: null,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Anime = mongoose.model('Anime', AnimeSchema);
export default Anime;
