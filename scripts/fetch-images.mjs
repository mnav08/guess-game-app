// One-off script: fetch item images from Wikipedia/Wikimedia and save them
// resized into public/images/<id>.jpg. Run with: node scripts/fetch-images.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const itemsPath = path.join(root, "src/data/items.json");
const imagesDir = path.join(root, "public/images");

const allItems = JSON.parse(readFileSync(itemsPath, "utf-8"));
const onlyIds = process.argv.slice(2);
const items = onlyIds.length
  ? allItems.filter((i) => onlyIds.includes(i.id))
  : allItems;

// Manual overrides where the item name doesn't match the right Wikipedia
// page title, or is ambiguous enough that a blind search could pick the
// wrong page (disambiguation pages, same-name-different-person, etc).
const titleOverrides = {
  diddy: "Sean Combs",
  "the-notorious-big": "The Notorious B.I.G.",
  "9-11": "September 11 attacks",
  "capitol-riot": "2021 United States Capitol attack",
  "jfk-assassination": "Assassination of John F. Kennedy",
  "will-smith-slaps-chris-rock": "Will Smith slapping incident",
  "titanic-sinking": "Sinking of the Titanic",
  "covid-19-pandemic": "COVID-19 pandemic",
  "moon-landing": "Apollo 11",
  "gta-6-release": "Grand Theft Auto VI",
  "astroworld": "Astroworld Festival crowd crush",
  "vinicius-jr": "Vinícius Júnior",
  "harry-potter": "Harry Potter (character)",
  "chris-evans": "Chris Evans (actor)",
  "ghostface": "Ghostface (Scream)",
  "sally": "Sally (The Nightmare Before Christmas)",
  "spongebob-squarepants": "SpongeBob SquarePants (character)",
  "scooby-doo": "Scooby-Doo (character)",
  "frankensteins-monster": "Frankenstein's monster",
};

// Items that are too ambiguous / sensitive to trust to an automated search.
// These are skipped outright and reported as needing manual sourcing.
const skipIds = new Set([
  "george-bush", // H.W. vs W. Bush — ambiguous which one
  "trump-assassination-attempt", // two separate attempts, which one?
  "bad-bunny-super-bowl", // specific future/recent event, high chance of wrong match
  "coldplay-kiss-cam-affair", // no dedicated Wikipedia page expected
]);

const UA =
  "guess-game-app-image-fetch/1.0 (personal party-game project; contact: n/a)";

async function fetchJsonWithRetry(url, attempt = 0) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (res.status === 429 && attempt < 4) {
    await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    return fetchJsonWithRetry(url, attempt + 1);
  }
  if (!res.ok) return null;
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function fetchSummary(title) {
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
    title
  )}`;
  return fetchJsonWithRetry(url);
}

async function searchTitle(query) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
    query
  )}&format=json&srlimit=1`;
  const data = await fetchJsonWithRetry(url);
  return data?.query?.search?.[0]?.title ?? null;
}

async function downloadAndResize(imageUrl, destPath) {
  const res = await fetch(imageUrl, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`download failed: ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  await sharp(buffer)
    .resize({ width: 800, withoutEnlargement: true })
    .jpeg({ quality: 82 })
    .toFile(destPath);
}

async function main() {
  if (!existsSync(imagesDir)) mkdirSync(imagesDir, { recursive: true });

  const succeeded = [];
  const needsManual = [];

  for (const item of items) {
    if (skipIds.has(item.id)) {
      needsManual.push({ id: item.id, name: item.name, reason: "ambiguous/skipped" });
      continue;
    }

    const title = titleOverrides[item.id] ?? item.name;
    try {
      let summary = await fetchSummary(title);

      if (!summary || summary.type === "disambiguation") {
        const found = await searchTitle(item.name);
        if (found) summary = await fetchSummary(found);
      }

      const thumb = summary?.thumbnail?.source || summary?.originalimage?.source;
      if (!thumb) {
        needsManual.push({ id: item.id, name: item.name, reason: "no image found" });
        continue;
      }

      const destPath = path.join(imagesDir, `${item.id}.jpg`);
      await downloadAndResize(thumb, destPath);
      succeeded.push({ id: item.id, name: item.name, title: summary.title });
      console.log(`✓ ${item.id} <- "${summary.title}"`);
    } catch (err) {
      needsManual.push({ id: item.id, name: item.name, reason: String(err.message || err) });
      console.log(`✗ ${item.id}: ${err.message || err}`);
    }

    // be polite to the API
    await new Promise((r) => setTimeout(r, 800));
  }

  console.log("\n=== Summary ===");
  console.log(`Downloaded: ${succeeded.length}/${items.length}`);
  console.log(`Needs manual sourcing: ${needsManual.length}`);
  for (const m of needsManual) {
    console.log(`  - ${m.id} (${m.name}): ${m.reason}`);
  }

  writeFileSync(
    path.join(root, "scripts/fetch-images-report.json"),
    JSON.stringify({ succeeded, needsManual }, null, 2)
  );
}

main();
