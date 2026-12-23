/** Fine wave lines behind the closing bands. */
export function Waves({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 420" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs><linearGradient id="wave"><stop stopColor="#7912ff" stopOpacity="0" /><stop offset=".45" stopColor="#a88bff" /><stop offset="1" stopColor="#5cc8f7" /></linearGradient></defs>
      {Array.from({ length: 15 }, (_, i) => <path key={i} stroke="url(#wave)" opacity={+(.75 - i * .042).toFixed(3)} vectorEffect="non-scaling-stroke" d={`M-20 ${330 + i * 7}C300 ${430 - i * 15} 560 ${190 + i * 17} 860 ${250 + i * 5}S1240 ${-20 + i * 23} 1460 ${70 + i * 9}`} />)}
    </svg>
  );
}
