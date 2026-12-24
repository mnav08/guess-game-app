import { useState } from "react";
import Home from "./components/Home";
import Instructions from "./components/Instructions";
import Countdown from "./components/Countdown";
import Playing from "./components/Playing";
import TimesUp from "./components/TimesUp";
import type { Item } from "./types";
import { useWakeLock } from "./hooks/useWakeLock";
import { pickRandomItem } from "./data/itemBag";

type Screen = "home" | "instructions" | "countdown" | "playing" | "timesUp";

const SEEN_INSTRUCTIONS_KEY = "guess-it:seen-instructions";

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [currentItem, setCurrentItem] = useState<Item | null>(null);

  useWakeLock(
    screen === "countdown" || screen === "playing" || screen === "timesUp",
  );

  function handleStart() {
    setCurrentItem(pickRandomItem());
    const hasSeenInstructions = localStorage.getItem(SEEN_INSTRUCTIONS_KEY);
    setScreen(hasSeenInstructions ? "countdown" : "instructions");
  }

  function handleHowToPlay() {
    setScreen("instructions");
  }

  function handleInstructionsContinue() {
    localStorage.setItem(SEEN_INSTRUCTIONS_KEY, "1");
    setScreen(currentItem ? "countdown" : "home");
  }

  if (screen === "home") {
    return <Home onStart={handleStart} onHowToPlay={handleHowToPlay} />;
  }

  if (screen === "instructions") {
    return <Instructions onContinue={handleInstructionsContinue} />;
  }

  if (screen === "countdown") {
    return <Countdown onComplete={() => setScreen("playing")} />;
  }

  if (screen === "playing" && currentItem) {
    return (
      <Playing
        key={currentItem.id}
        item={currentItem}
        onSkip={() => setCurrentItem(pickRandomItem())}
        onTimeUp={() => setScreen("timesUp")}
      />
    );
  }

  if (screen === "timesUp" && currentItem) {
    return (
      <TimesUp
        item={currentItem}
        onNext={() => {
          setCurrentItem(pickRandomItem());
          setScreen("countdown");
        }}
      />
    );
  }

  return null;
}

export default App;
