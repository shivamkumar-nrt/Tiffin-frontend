/**
 * Render-style page backdrop: flat neutral surface, a faint line grid that fades out
 * towards the bottom, and a soft violet glow at the top. Pure CSS, fixed behind the app.
 */
export default function AppBackdrop() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(var(--c-stone-200) / 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-stone-200) / 0.55) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
        }}
      />
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgb(var(--c-gold-500) / 0.07), transparent)' }}
      />
    </div>
  );
}
