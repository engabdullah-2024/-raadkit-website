/** One dot for each record the server kept. */
export function Dots({ count }: { count: 1 | 2 }) {
  const extra = count > 1;
  return (
    <span className="inline-flex items-center">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} aria-hidden="true" className={`mr-[5px] inline-block size-[13px] rounded-full ${extra ? 'bg-foreground' : 'bg-dot'}`} />
      ))}
      <span className={`ml-1.5 ${extra ? 'font-semibold' : 'text-muted'}`}>{count}</span>
    </span>
  );
}
