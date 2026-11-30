// Ready-made fighter portraits a new challenger can pick instead of taking
// a photo. Drop the images in public/presets/ and list them here; any shape
// works (they're centre-cropped to the 4:5 card). They're used as-is — no
// trip through the portrait generator — so they should already be finished
// arcade portraits. `name` is optional and only labels the tile.
//
// Entries without a `src` are placeholders: they show a silhouette and
// can't be picked.
export const PRESETS = [
  { id: "preset-1" },
  { id: "preset-2" },
  { id: "preset-3" },
  { id: "preset-4" },
  { id: "preset-5" },
  { id: "preset-6" },
  { id: "preset-7" },
  { id: "preset-8" },
  { id: "preset-9" },
];
// e.g. { id: "ryu-ish", name: "Wanderer", src: "/presets/wanderer.png" }
