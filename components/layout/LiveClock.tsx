'use client';

import { useEffect, useState } from 'react';

export function LiveClock() {
  const [time, setTime] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-NG', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return <time className="font-mono text-xs text-muted tabular-nums" dateTime="">--:--:-- WAT</time>;
  }

  return (
    <time className="font-mono text-xs text-muted tabular-nums" dateTime={new Date().toISOString()}>
      {time} WAT
    </time>
  );
}