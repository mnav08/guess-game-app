import { useCountdown } from "../hooks/useCountdown";

type CountdownProps = {
  onComplete: () => void;
};

export default function Countdown({ onComplete }: CountdownProps) {
  const secondsLeft = useCountdown(3, { onComplete });

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-felt-teal">
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, #FFF7E0 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <span className="relative font-display text-[35vw] leading-none text-card-cream drop-shadow-[0_6px_0_#0A5654] sm:text-[200px]">
        {secondsLeft}
      </span>
    </div>
  );
}
