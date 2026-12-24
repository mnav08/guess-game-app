import type { Item } from "../types";

type TimesUpProps = {
  item: Item;
  onNext: () => void;
};

export default function TimesUp({ item, onNext }: TimesUpProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center gap-8 overflow-hidden bg-stamp-red px-6 py-10 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, #FFF7E0 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <h1 className="relative font-display text-4xl text-card-cream drop-shadow-[0_3px_0_#1F2A2A] sm:text-5xl">
        Time&rsquo;s up!
      </h1>

      <div className="relative flex w-full max-w-sm flex-1 -rotate-2 flex-col items-center justify-center gap-6 rounded-2xl bg-card-cream px-6 py-8 shadow-[0_8px_0_#1F2A2A]">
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

        <h2 className="font-display text-4xl leading-tight text-ink">
          {item.name}
        </h2>
      </div>

      <button
        type="button"
        onClick={onNext}
        className="relative rounded-2xl border-b-[6px] border-b-ink bg-card-cream px-12 py-4 font-display text-2xl text-stamp-red transition-transform active:translate-y-1 active:border-b-2"
      >
        Next
      </button>
    </div>
  );
}
