import { createServer } from "node:http";
import { createHash, randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const clientId = process.argv[2] || process.env.SPOTIFY_CLIENT_ID;
if (!clientId || !/^[a-zA-Z0-9]+$/.test(clientId)) {
  throw new Error("Run node scripts/connect-spotify.mjs YOUR_CLIENT_ID");
}
const redirect = "http://127.0.0.1:4382/callback";
const verifier = randomBytes(48).toString("base64url");
const state = randomBytes(32).toString("hex");
const authorize = new URL("https://accounts.spotify.com/authorize");
authorize.search = new URLSearchParams({
  client_id: clientId, response_type: "code", redirect_uri: redirect, state,
  scope: "user-read-currently-playing user-read-recently-played",
  code_challenge_method: "S256",
  code_challenge: createHash("sha256").update(verifier).digest("base64url"),
}).toString();

const server = createServer(async (req, res) => {
  const url = new URL(req.url, redirect);
  if (url.pathname !== "/callback" || url.searchParams.get("state") !== state) {
    res.writeHead(400).end("Invalid callback.");
    return;
  }
  try {
    const code = url.searchParams.get("code");
    if (!code) throw new Error("Authorization was declined.");
    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      body: new URLSearchParams({ grant_type: "authorization_code", code,
        redirect_uri: redirect, client_id: clientId, code_verifier: verifier }),
    });
    if (!response.ok) throw new Error("Spotify authorization failed.");
    const { refresh_token } = await response.json();
    if (!refresh_token || !/^[\w.~-]+$/.test(refresh_token)) throw new Error("Invalid token response.");
    const file = new URL("../.env.local", import.meta.url);
    const previous = await readFile(file, "utf8").catch(error => {
      if (error.code === "ENOENT") return "";
      throw error;
    });
    const preserved = previous.replace(/^SPOTIFY_(?:CLIENT_ID|REFRESH_TOKEN)=.*\n?/gm, "");
    await writeFile(file, preserved.trimEnd() + "\nSPOTIFY_CLIENT_ID=" + clientId +
      "\nSPOTIFY_REFRESH_TOKEN=" + refresh_token + "\n", { mode: 0o600 });
    res.end("Spotify connected. You can return to the portfolio.");
    console.log("Spotify connected. Credentials saved to .env.local.");
  } catch {
    res.writeHead(400).end("Connection failed. Run the setup command again.");
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
server.listen(4382, "127.0.0.1", () => console.log("Open this Spotify approval link:\n" + authorize));
