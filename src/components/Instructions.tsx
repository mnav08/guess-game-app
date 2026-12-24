type InstructionsProps = {
  onContinue: () => void;
};

const RULES = [
  "One player guesses — everyone else gives clues out loud.",
  "The guesser must not see the screen. Prop the phone up facing the clue-givers.",
  "Each round has a 2-minute timer, a name, an image, and a category.",
  "Skip is unlimited — it swaps to a new random item and keeps the timer running.",
  "No scoring, no sound, no vibration. Just guess and move on.",
];

export default function Instructions({ onContinue }: InstructionsProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden bg-felt-teal px-6 py-12 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, #FFF7E0 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative flex w-full max-w-sm flex-col gap-6 rounded-2xl bg-card-cream px-6 py-8 shadow-[0_8px_0_#0A5654]">
        <h1 className="font-display text-3xl text-stamp-red">How to play</h1>

        <ul className="flex flex-col gap-4 text-left font-body text-ink">
          {RULES.map((rule) => (
            <li key={rule} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-1 h-2 w-2 shrink-0 rounded-full bg-stamp-red"
              />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="relative rounded-2xl border-b-[6px] border-b-[#8c2720] bg-stamp-red px-12 py-4 font-display text-2xl text-card-cream transition-transform active:translate-y-1 active:border-b-2"
      >
        Got it!
      </button>
    </div>
  );
}
