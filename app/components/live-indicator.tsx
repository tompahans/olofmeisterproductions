"use client";

import { useEffect, useState } from "react";

type TwitchStatus = {
  isLive: boolean;
  channelLogin: string;
};

function isTwitchStatus(value: unknown): value is TwitchStatus {
  return (
    typeof value === "object" &&
    value !== null &&
    "isLive" in value &&
    typeof value.isLive === "boolean" &&
    "channelLogin" in value &&
    typeof value.channelLogin === "string"
  );
}

export function LiveIndicator() {
  const [status, setStatus] = useState<TwitchStatus | null>(null);

  useEffect(() => {
    let active = true;

    async function checkStatus() {
      try {
        const response = await fetch("/api/twitch/live", { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`Twitch status request failed (${response.status})`);
        }

        const result: unknown = await response.json();
        if (!isTwitchStatus(result)) {
          throw new Error("Twitch status endpoint returned an invalid response");
        }

        if (active) {
          setStatus(result);
        }
      } catch (error) {
        console.error("Unable to retrieve Twitch live status.", error);
        if (active) {
          setStatus(null);
        }
      }
    }

    void checkStatus();
    const intervalId = window.setInterval(() => {
      void checkStatus();
    }, 2 * 60_000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  if (!status?.isLive) {
    return null;
  }

  return (
    <a
      className="live-indicator"
      href={`https://www.twitch.tv/${encodeURIComponent(status.channelLogin)}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`Watch ${status.channelLogin} live on Twitch (opens in a new tab)`}
    >
      <span className="live-indicator-dot" aria-hidden="true" />
      <span className="live-indicator-label">
        <span>CURRENTLY</span>
        <span className="live-indicator-extra">LIVE</span>
      </span>
     
    </a>
  );
}
