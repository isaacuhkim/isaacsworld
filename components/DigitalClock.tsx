"use client";

import { useEffect, useState } from "react";

const pad = (value: number) => String(value).padStart(2, "0");

function formatLocalTime(now: Date): string {
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

export function DigitalClock() {
  const [timeText, setTimeText] = useState<string>("00:00:00");
  const [isoTime, setIsoTime] = useState<string>("");

  useEffect(() => {
    let intervalId: number | undefined;

    const update = () => {
      const now = new Date();
      setTimeText(formatLocalTime(now));
      setIsoTime(now.toISOString());
    };

    update();

    const msUntilNextSecond = 1000 - new Date().getMilliseconds();
    const timeoutId = window.setTimeout(() => {
      update();
      intervalId = window.setInterval(update, 1000);
    }, msUntilNextSecond);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  return (
    <time
      id="digital-clock"
      className="caption clock"
      dateTime={isoTime || undefined}
      aria-label="Current local time"
      suppressHydrationWarning
    >
      {timeText}
    </time>
  );
}
