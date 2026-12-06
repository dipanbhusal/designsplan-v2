import type { IncomingMessage, ServerResponse } from "http";

function parseCookies(header: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!header) return cookies;
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k) cookies[k] = decodeURIComponent(v.join("="));
  }
  return cookies;
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
) {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  const clientSecret = process.env.OAUTH_GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    res.statusCode = 500;
    res.end("Missing GitHub OAuth environment variables.");
    return;
  }

  const host = req.headers.host || "";
  const isLocal = host.includes("localhost") || host.startsWith("127.0.0.1");
  const protocol = isLocal ? "http" : "https";
  const expectedOrigin = `${protocol}://${host}`;

  const url = new URL(req.url || "/", expectedOrigin);
  const code = url.searchParams.get("code");
  const returnedState = url.searchParams.get("state");
  const cookies = parseCookies(req.headers.cookie);
  const savedState = cookies.decap_oauth_state;

  // Prevent caching of OAuth responses and clear state cookie immediately
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader(
    "Set-Cookie",
    `decap_oauth_state=; Path=/api; HttpOnly; SameSite=Lax; Max-Age=0${!isLocal ? "; Secure" : ""}`
  );

  if (!code || !returnedState || !savedState || returnedState !== savedState) {
    res.statusCode = 403;
    res.setHeader("Content-Type", "text/html");
    res.end(
      renderAuthResponse(
        "error",
        { error: "Invalid or expired OAuth state. Please try logging in again." },
        expectedOrigin
      )
    );
    return;
  }

  try {
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const data = (await tokenRes.json()) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };

    if (data.error || !data.access_token) {
      res.statusCode = 401;
      res.setHeader("Content-Type", "text/html");
      res.end(
        renderAuthResponse(
          "error",
          { error: data.error_description || data.error || "OAuth failed" },
          expectedOrigin
        )
      );
      return;
    }

    // Optional strict allowlist via ALLOWED_GITHUB_USERS="user1,user2"
    const allowedEnv = process.env.ALLOWED_GITHUB_USERS;
    if (allowedEnv) {
      const allowedUsers = allowedEnv
        .split(",")
        .map((u) => u.trim().toLowerCase())
        .filter(Boolean);

      const userRes = await fetch("https://api.github.com/user", {
        headers: {
          Authorization: `Bearer ${data.access_token}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "DesignsPlan-CMS",
        },
      });
      const user = (await userRes.json()) as { login?: string };

      if (!user.login || !allowedUsers.includes(user.login.toLowerCase())) {
        res.statusCode = 403;
        res.setHeader("Content-Type", "text/html");
        res.end(
          renderAuthResponse(
            "error",
            { error: "Your GitHub account is not authorized to access this CMS." },
            expectedOrigin
          )
        );
        return;
      }
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    res.end(
      renderAuthResponse(
        "success",
        {
          token: data.access_token,
          provider: "github",
        },
        expectedOrigin
      )
    );
  } catch (err) {
    res.statusCode = 500;
    res.end(`OAuth callback error: ${(err as Error).message}`);
  }
}

function renderAuthResponse(
  status: "success" | "error",
  content: object,
  expectedOrigin: string
) {
  const payload = JSON.stringify(content)
    .replace(/</g, "\\u003c")
    .replace(/'/g, "\\'");
  return `<!doctype html>
<html>
  <body>
    <script>
      (function() {
        var expectedOrigin = ${JSON.stringify(expectedOrigin)};
        function receiveMessage(e) {
          if (e.origin !== expectedOrigin) return;
          window.opener.postMessage(
            'authorization:github:${status}:${payload}',
            expectedOrigin
          );
          window.removeEventListener("message", receiveMessage, false);
        }
        window.addEventListener("message", receiveMessage, false);
        window.opener.postMessage("authorizing:github", expectedOrigin);
      })();
    </script>
  </body>
</html>`;
}
