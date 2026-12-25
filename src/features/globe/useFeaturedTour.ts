import { useEffect, useState } from 'react';

const INTERVAL_MS = 8000;

/** Steps through `count` items on a timer until the visitor takes over. */
export function useFeaturedTour(count: number, canPlay: boolean) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const running = playing && canPlay && count > 1;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [running, index, count]);

  return {
    index,
    playing,
    togglePlaying: () => setPlaying((value) => !value),
    step: (offset: number) => {
      setPlaying(false);
      setIndex((i) => (i + offset + count) % count);
    },
  };
}
