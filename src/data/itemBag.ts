import items from "./items.json";
import type { Item } from "../types";

function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

let bag: Item[] = [];
let lastId: string | null = null;

function refillBag() {
  bag = shuffle(items);
  // bag.pop() dispenses from the end, so avoid handing out the same item
  // that just ended the previous bag.
  const nextIndex = bag.length - 1;
  if (bag.length > 1 && bag[nextIndex].id === lastId) {
    const swapIndex = Math.floor(Math.random() * nextIndex);
    [bag[nextIndex], bag[swapIndex]] = [bag[swapIndex], bag[nextIndex]];
  }
}

export function pickRandomItem(): Item {
  if (bag.length === 0) refillBag();
  const item = bag.pop()!;
  lastId = item.id;
  return item;
}
