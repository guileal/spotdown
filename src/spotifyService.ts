import axios from 'axios'
import dotenv from 'dotenv'

dotenv.config()

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET

export async function getSpotifyAccessToken(): Promise<string> {
  const authOptions = {
    url: 'https://accounts.spotify.com/api/token',
    headers: {
      Authorization:
        'Basic ' +
        Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    data: 'grant_type=client_credentials',
  }

  const response = await axios.post(authOptions.url, authOptions.data, {
    headers: authOptions.headers,
  })
  return response.data.access_token
}

export async function getTrackMetadata(trackId: string) {
  const token = await getSpotifyAccessToken()
  const response = await axios.get(
    `https://api.spotify.com/v1/tracks/${trackId}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  )

  // Usando tipagem do Spotify para garantir integridade
  const track: SpotifyApi.TrackObjectFull = response.data
  return {
    name: track.name ?? 'Unknown Track',
    artist: track.artists?.[0]?.name ?? 'Unknown Artist',
    album: track.album?.name ?? 'Unknown Album',
    duration: track.duration_ms ?? 0,
  }
}

export async function getPlaylistTracks(playlistId: string) {
  const token = await getSpotifyAccessToken()

  const response = await axios.get(
    `https://open.spotify.com/track/4cOdK2wGvS9GvXmR90yOly?si=0280a96495204432${playlistId}/tracks`,
    {
      headers: { Authorization: `Bearer ${token}` },
      params: {
        limit: 10, // LIMITE DE SEGURANÇA PARA ESTUDO (Evita travar seu PC/IP)
        fields: 'items(track(name,artists(name)))', // Filtra só o necessário (Arquitetura limpa)
      },
    },
  )

  // Mapeia o retorno complexo do Spotify para um array simples
  return response.data.items.map((item: any) => ({
    name: item.track.name,
    artist: item.track.artists[0].name,
  }))
}
