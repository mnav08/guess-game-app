type HomeProps = {
  onStart: () => void;
  onHowToPlay: () => void;
};

export default function Home({ onStart, onHowToPlay }: HomeProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-12 overflow-hidden bg-felt-teal px-6 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, #FFF7E0 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative flex flex-col items-center gap-4">
        <h1 className="font-display text-5xl leading-tight text-card-cream drop-shadow-[0_3px_0_#0A5654] sm:text-6xl">
          Guess It!
        </h1>
        <p className="max-w-xs font-body text-lg text-card-cream/90">
          One player guesses, everyone else gives the clues.
        </p>
      </div>

      <div className="relative flex flex-col items-center gap-6">
        <button
          type="button"
          onClick={onStart}
          className="rounded-2xl border-b-[6px] border-b-[#8c2720] bg-stamp-red px-12 py-4 font-display text-2xl text-card-cream transition-transform active:translate-y-1 active:border-b-2"
        >
          Start
        </button>
        <button
          type="button"
          onClick={onHowToPlay}
          className="font-body text-card-cream/80 underline underline-offset-4"
        >
          How to play
        </button>
      </div>
    </div>
  );
}
