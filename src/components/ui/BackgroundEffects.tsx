/** Static, GPU-cheap background: emerald light plus a faint grid that fades out downward. */
export function BackgroundEffects() {
  const fade =
    "radial-gradient(ellipse 75% 100% at 50% 0%, #000 25%, transparent 75%)";

  return (
    <div
      aria-hidden="true"
      className="bg-glow pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="bg-grid absolute inset-x-0 top-0 h-[44rem]"
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      />
    </div>
  );
}
