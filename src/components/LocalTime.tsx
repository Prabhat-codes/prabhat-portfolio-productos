"use client";

// "It's 8:15 am in Jamshedpur": live local time, so visitors know when to expect a reply.
import { useEffect, useState } from "react";

export default function LocalTime({ city = "Jamshedpur", tz = "Asia/Kolkata", className = "" }: { city?: string; tz?: string; className?: string }) {
  const [now, setNow] = useState<string | null>(null);
  const [awake, setAwake] = useState(true);
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setNow(d.toLocaleTimeString("en-IN", { timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase());
      const h = Number(d.toLocaleString("en-GB", { timeZone: tz, hour: "2-digit", hour12: false }));
      setAwake(h >= 8 && h < 24);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [tz]);
  if (!now) return null;
  return (
    <p className={className}>
      It&apos;s {now} in {city}. {awake ? "Usually replies within 24 hours." : "Probably asleep, but replies within 24 hours."}
    </p>
  );
}
