/**
 * NetDine wordmark. Shows the navy/purple logo on light theme and the white/purple
 * variant on dark theme (switched in CSS via [data-theme]).
 */
export default function BrandLogo({ className = 'h-8 w-auto', priority = false }: { className?: string; priority?: boolean }) {
  const common = { alt: 'NetDine', width: 542, height: 160, decoding: 'async' as const, loading: priority ? ('eager' as const) : ('lazy' as const) };
  return (
    <span className="inline-flex items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/netdine-logo.png" className={`brand-logo-light ${className}`} {...common} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/netdine-logo-dark.png" className={`brand-logo-dark ${className}`} {...common} aria-hidden alt="" />
    </span>
  );
}
