/** Turns rows of characters into one path covering every cell that holds `colour`. One character is one pixel. */
export const toPath = (rows: string[], colour: string) =>
  rows
    .flatMap((row, y) =>
      [...row.matchAll(new RegExp(`${colour}+`, "g"))].map((m) => `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`),
    )
    .join("");
