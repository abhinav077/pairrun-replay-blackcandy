# Music for pairrun's runs: 40 artists with an album each, 12 songs an album. Made without files,
# because the app's own library comes from a folder of music. Same rows every time.
now = Time.utc(2026, 1, 1)
40.times do |i|
  number = i + 1
  artist = Artist.create!(name: "Artist #{number}", created_at: now, updated_at: now)
  album = Album.create!(name: "Album #{number}", artist: artist, year: 1980 + number, genre: "Genre #{number % 5}",
    created_at: now + number.minutes, updated_at: now)
  Song.insert_all!(Array.new(12) { |track|
    key = "#{number}-#{track + 1}"
    { name: "Song #{key}", file_path: "/music/#{key}.mp3", file_path_hash: key, md5_hash: key, duration: 180 + track,
      tracknum: track + 1, discnum: 1, album_id: album.id, artist_id: artist.id, created_at: now, updated_at: now }
  })
end
