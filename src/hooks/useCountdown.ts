import { useEffect, useRef, useState } from "react";

type UseCountdownOptions = {
  onComplete?: () => void;
};

export function useCountdown(
  seconds: number,
  { onComplete }: UseCountdownOptions = {},
) {
  const [secondsLeft, setSecondsLeft] = useState(seconds);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    setSecondsLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onCompleteRef.current?.();
      return;
    }
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  return secondsLeft;
}
