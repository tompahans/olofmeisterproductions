import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type TwitchTokenCache = {
  accessToken: string;
  expiresAt: number;
};

let tokenCache: TwitchTokenCache | null = null;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function getAppAccessToken(clientId: string, clientSecret: string) {
  if (tokenCache && tokenCache.expiresAt > Date.now()) {
    return tokenCache.accessToken;
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "client_credentials",
  });
  const response = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Twitch token request failed (${response.status})`);
  }

  const payload: unknown = await response.json();
  if (
    !isRecord(payload) ||
    typeof payload.access_token !== "string" ||
    typeof payload.expires_in !== "number" ||
    !Number.isFinite(payload.expires_in) ||
    payload.expires_in <= 0
  ) {
    throw new Error("Twitch token endpoint returned an invalid response");
  }

  tokenCache = {
    accessToken: payload.access_token,
    expiresAt: Date.now() + Math.max(payload.expires_in * 1000 - 60_000, 0),
  };
  return tokenCache.accessToken;
}

export async function GET() {
  const channelLogin = process.env.TWITCH_CHANNEL?.trim();
  const clientId = process.env.TWITCH_CLIENT_ID?.trim();
  const clientSecret = process.env.TWITCH_CLIENT_SECRET?.trim();
  if (!channelLogin || !clientId || !clientSecret) {
    const missing = [
      !channelLogin ? "TWITCH_CHANNEL" : null,
      !clientId ? "TWITCH_CLIENT_ID" : null,
      !clientSecret ? "TWITCH_CLIENT_SECRET" : null,
    ].filter((value): value is string => value !== null);
    console.error(`Twitch live status is missing configuration: ${missing.join(", ")}`);
    return NextResponse.json(
      { error: "Twitch live status is not configured" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!/^[a-zA-Z0-9_]{1,25}$/.test(channelLogin)) {
    console.error("Twitch live status has an invalid TWITCH_CHANNEL value.");
    return NextResponse.json(
      { error: "Twitch channel configuration is invalid" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const accessToken = await getAppAccessToken(clientId, clientSecret);
    const streamsUrl = new URL("https://api.twitch.tv/helix/streams");
    streamsUrl.searchParams.set("user_login", channelLogin);
    const response = await fetch(streamsUrl, {
      headers: {
        "Client-Id": clientId,
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Twitch stream request failed (${response.status})`);
    }

    const payload: unknown = await response.json();
    if (!isRecord(payload) || !Array.isArray(payload.data)) {
      throw new Error("Twitch stream endpoint returned an invalid response");
    }

    return NextResponse.json(
      { isLive: payload.data.length > 0, channelLogin },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Unable to check Twitch live status.", error);
    return NextResponse.json(
      { error: "Unable to check Twitch live status" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
