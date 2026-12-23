// Interface icons drawn to match the original Sample 05 set: 24px grid, 1.65 stroke, round ends.
const paths: Record<string, string> = {
  phone: 'M6 3H4a2 2 0 0 0-2 2c.8 9 8 16 17 17a2 2 0 0 0 2-2v-3l-5-2-2 2a17 17 0 0 1-7-7l2-2-2-5z',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  arrow: 'M3 12h18m-7-7 7 7-7 7', diagonal: 'M5 19 19 5M6 5h13v13', drop: 'M12 3v18m-7-7 7 7 7-7', down: 'M6 9l6 6 6-6',
  menu: 'M3 8h18M3 16h18', close: 'M5 5l14 14M19 5 5 19', check: 'M5 12.5l4.5 4.5L19 7',
  target: 'M21.2 10.5A9.5 9.5 0 1 1 13.5 2.8M17 11a5 5 0 1 1-4-4M12 12l6-6m-1 1V4l3-3v3h3l-3 3z',
  megaphone: 'M2 10v4h5l12 5V5L7 10zm5 0v4m-2 0 2 6h3l-2-6M22 10v4',
  people: 'M15 20v-2c0-5-13-5-13 0v2M5 7.5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M16 4c4 0 4 7 0 7m1 3q5 0 5 6',
  cap: 'm1 9 11-6 11 6-11 6L1 9zm4 3v5q7 6 14 0v-5m3-2v7',
  chip: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0m-6-4-2 6-6 2 2-6z',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  person: 'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 21c0-4 3-7 7-7s7 3 7 7M19 8v6M16 11h6',
  signal: 'M12 12h.01M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8',
  steps: 'M3 20h5v-5h5v-5h5V5h3M4 9l5-5M5 4h4v4',
  nodes: 'M9 9h6v6H9zM5 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6.5 6.5L9 9M17.5 6.5L15 9M12 15v2',
  trend: 'M3 20V4m0 16h18M6 15l5-6 4 3 6-8m-5 0h5v5',
  loop: 'M20 7v5h-5M4 17v-5h5M5.5 9a7 7 0 0 1 12-2.5L20 9M18.5 15a7 7 0 0 1-12 2.5L4 15',
  pie: 'M10 3a9 9 0 1 0 11 11H10zM14 2v8h8a9 9 0 0 0-8-8z', bolt: 'm14 2-11 12h8l-1 8 11-13h-8z', clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l5 3',
  list: 'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1', layers: 'm12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5', plus: 'M12 4v16M4 12h16', record: 'M4 5h16v14H4zM4 9h16M8 13h3M8 16h8',
  coin: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.4 0-2.6-.6-3.1-1.7M12 6v1.5M12 16.5V18',
  key: 'M8 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM11.5 11.5L21 21M17 17l2-2',
};

export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[name] ?? paths.arrow} /></svg>;
}
