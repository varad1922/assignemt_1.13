import mongoose from 'mongoose';

const SongSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  duration: Number,
  album: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Album'
  },
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  }
});

const Song = mongoose.model('Song', SongSchema);
export default Song;
