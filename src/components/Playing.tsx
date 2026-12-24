import { useCountdown } from "../hooks/useCountdown";
import type { Item } from "../types";

const ROUND_SECONDS = 120;

type PlayingProps = {
  item: Item;
  onSkip: () => void;
  onTimeUp: () => void;
};

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function Playing({ item, onSkip, onTimeUp }: PlayingProps) {
  const secondsLeft = useCountdown(ROUND_SECONDS, { onComplete: onTimeUp });

  return (
    <div className="relative flex min-h-screen flex-col items-center gap-8 overflow-hidden bg-felt-teal px-6 py-10 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, #FFF7E0 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative rounded-full bg-ink px-6 py-2 font-display text-3xl text-card-cream">
        {formatTime(secondsLeft)}
      </div>

      <div className="relative flex w-full max-w-sm flex-1 -rotate-2 flex-col items-center justify-center gap-6 rounded-2xl bg-card-cream px-6 py-8 shadow-[0_8px_0_#0A5654]">
        <span className="rounded-full bg-stamp-red px-4 py-1 font-body text-sm uppercase tracking-wide text-card-cream">
          {item.category}
        </span>

        <div className="flex aspect-square w-full items-center justify-center rounded-xl border-4 border-dashed border-ink/40 bg-white/40 p-2">
          <img
            src={item.image}
            alt=""
            className="h-full w-full rounded-lg object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <h1 className="font-display text-4xl leading-tight text-ink">
          {item.name}
        </h1>
      </div>

      <button
        type="button"
        onClick={onSkip}
        className="relative rounded-2xl border-b-[6px] border-b-[#8c2720] bg-stamp-red px-12 py-4 font-display text-2xl text-card-cream transition-transform active:translate-y-1 active:border-b-2"
      >
        Skip
      </button>
    </div>
  );
}
