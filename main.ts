// Deterministic BotArena bidding strategy.
// Cost is 3 points per capacity unit, so a bid must be above 3 * size,
// at or below the ceiling, and the size must fit the capacity left.
// Bid a small fixed margin over cost: 2 points, plus 1 from seat 2
// (seat 1 wins ties, so seat 2 pays a point to break them), plus 1
// when capacity is scarce (6 or fewer units left) to save room for
// later orders. The bid is capped at the ceiling; when no valid bid
// exists, pass. Same input always gives the same answer.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.trim().split("\n");
const count = Number(lines[0]);
const answers: string[] = [];

for (let index = 1; index <= count; index += 1) {
  const parts = lines[index].split(" ").map(Number);
  const size = parts[1];
  const ceiling = parts[2];
  const capacity = parts[3];
  const seat = parts[4];
  const cost = 3 * size;
  if (size > capacity || ceiling <= cost) {
    answers.push("pass");
  } else {
    let bid = cost + 2;
    if (seat === 2) {
      bid += 1;
    }
    if (capacity <= 6) {
      bid += 1;
    }
    if (bid > ceiling) {
      bid = ceiling;
    }
    answers.push(String(bid));
  }
}

writeFileSync(
  "/output/" + name.slice(0, -3) + ".out",
  answers.join("\n") + "\n",
);
