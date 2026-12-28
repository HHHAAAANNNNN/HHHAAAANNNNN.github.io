/** The shared visual pattern from the AITUNANETRA (01) cover. */
export default function CoverOverlay({
  index,
  total,
  category,
  title,
  label,
}: {
  index: string;
  total: string;
  category: string;
  title: string;
  label: string;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
      <div className="absolute inset-[2.1cqw] border border-white/15" />
      <div className="absolute inset-0 flex flex-col px-[5cqw] py-[4.6cqw]">
        <div className="flex items-center justify-between border-b border-white/15 pb-[1.6cqw] font-mono text-[1.4cqw] tracking-[0.16em] text-white/60 uppercase">
          <span>
            {index} / {total}
          </span>
          <span>{category}</span>
        </div>
        <div className="flex flex-1 flex-col justify-center">
          <p className="text-[8.2cqw] leading-[0.95] font-bold tracking-[-0.04em] text-white">
            {title}
          </p>
          <span className="mt-[2.6cqw] block h-[0.6cqw] w-[4.4cqw] bg-[#22C55E]" />
          <p className="mt-[3cqw] font-mono text-[1.4cqw] tracking-[0.12em] text-white/60 uppercase">
            {label}
          </p>
          <p className="mt-[1.6cqw] font-mono text-[1.4cqw] tracking-[0.12em] text-white/50 uppercase">
            Farhan Nugraha
          </p>
        </div>
      </div>
    </div>
  );
}
