import crypto from "crypto";
import type { IncomingMessage, ServerResponse } from "http";

export default function handler(req: IncomingMessage, res: ServerResponse) {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  if (!clientId) {
    res.statusCode = 500;
    res.end("Missing OAUTH_GITHUB_CLIENT_ID environment variable.");
    return;
  }

  const host = req.headers.host || "";
  const isLocal = host.includes("localhost") || host.startsWith("127.0.0.1");
  const protocol = isLocal ? "http" : "https";
  const redirectUri = `${protocol}://${host}/api/callback`;

  // Generate CSRF state token and store in an HttpOnly cookie
  const state = crypto.randomBytes(24).toString("hex");
  const cookieFlags = [
    `decap_oauth_state=${state}`,
    "Path=/api",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=600",
    !isLocal ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "repo,user",
    state,
  });

  res.statusCode = 302;
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Set-Cookie", cookieFlags);
  res.setHeader(
    "Location",
    `https://github.com/login/oauth/authorize?${params.toString()}`
  );
  res.end();
}
