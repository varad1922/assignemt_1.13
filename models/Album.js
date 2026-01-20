import mongoose from 'mongoose';

const AlbumSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  releaseYear: Number,
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  }
});

const Album = mongoose.model('Album', AlbumSchema);
export default Album;
