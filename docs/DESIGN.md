# BeatHub Design Document

## 1. Data Relationships Overview
BeatHub uses a relational schema structure where models reference each other using ObjectId.  
Here is the relationship map:

- **Artist**
  - Parent entity for Album and Song
- **Album**
  - References Artist
- **Song**
  - References Artist and Album
- **User**
  - Standalone entity
- **Playlist**
  - References User
  - Contains an array of Song references

---

## 2. Why I Designed It This Way

### Q1: Why did you reference Songs in the Playlist instead of embedding them?

**Answer:**  
Songs are reused across many playlists. If Song data ever changes (example: corrected title or updated duration), referencing ensures every playlist automatically shows the updated data.  
If we embedded songs inside each playlist, we would need to update dozens of playlists manually each time.  
Referencing provides:
- Better data consistency
- No duplication
- Smaller playlist documents

---

### Q2: Why did you reference Artist in the Song model?

**Answer:**  
This allows efficient queries like:
- “Give me all songs by Daft Punk”
- “Show albums and songs from a specific artist”

If we only referenced an Album → Artist, then to find songs by an artist, MongoDB would need multiple steps (join album → songs).  
Direct Artist reference makes queries faster, cleaner, and reduces DB lookups.

---

## 3. Schema Flow

Artist → Album → Song  
User → Playlist → Songs[]

This creates a scalable structure similar to Spotify/Apple Music.

