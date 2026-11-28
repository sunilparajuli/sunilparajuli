"use client";
import { useEffect, useState } from "react";

export default function LocalTime({ timeZone = "Asia/Kathmandu" }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <time suppressHydrationWarning>
      {now
        ? now.toLocaleTimeString("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit" })
        : "--:--:--"}
    </time>
  );
}
