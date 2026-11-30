interface SpotifyTrack {
  type: string;
  name: string;
  artists: { name: string }[];
  album: { images: { url: string }[] };
  external_urls: { spotify?: string };
}

let credentials: { token: string; expires: number } | undefined;

async function accessToken(client: string, refresh: string) {
  if (credentials && credentials.expires > Date.now()) return credentials.token;
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    body: new URLSearchParams({ grant_type: "refresh_token", client_id: client, refresh_token: refresh }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Spotify authorization unavailable");
  const data = await response.json();
  credentials = { token: data.access_token, expires: Date.now() + (data.expires_in - 60) * 1000 };
  return credentials.token;
}

async function playback(path: string, token: string) {
  const response = await fetch("https://api.spotify.com/v1/me/player/" + path, {
    headers: { Authorization: "Bearer " + token },
    next: { revalidate: 30 },
    signal: AbortSignal.timeout(6000),
  });
  if (response.status === 401) credentials = undefined;
  if (!response.ok) throw new Error("Spotify playback unavailable");
  return response.status === 204 ? null : response.json();
}

export async function GET() {
  const client = process.env.SPOTIFY_CLIENT_ID;
  const refresh = process.env.SPOTIFY_REFRESH_TOKEN;
  if (!client || !refresh) return Response.json(null);
  try {
    const token = await accessToken(client, refresh);
    const current = await playback("currently-playing", token);
    const live = current?.is_playing && current.item?.type === "track";
    const track: SpotifyTrack | undefined = live ? current.item :
      (await playback("recently-played?limit=1", token))?.items?.[0]?.track;
    const result = track?.external_urls.spotify ? {
      live: Boolean(live), title: track.name, artist: track.artists.map(a => a.name).join(", "),
      cover: track.album.images.at(-1)?.url, url: track.external_urls.spotify,
    } : null;
    return Response.json(result, { headers: { "Cache-Control": "public, s-maxage=30" } });
  } catch {
    return Response.json(null, { status: 503 });
  }
}
