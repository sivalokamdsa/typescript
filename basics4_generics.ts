const gameScores = [14, 21, 33, 54, 22];

const favouriteThings = [
  "raindrops on roses",
  "whiskers on kittens",
  "bright copper kettles",
  "warm woolen mittens",
];

const voters = [
  { name: "Alice", age: 40 },
  { name: "Bob", age: 35 },
];

function getLastItem<T>(array: T[]): T | undefined {
  return array[array.length - 1];
}

const gamescore = getLastItem(gameScores);
const favouriteThing = getLastItem(favouriteThings);
const voter = getLastItem(voters);

console.log(`gamescore ${gamescore}`);
console.log(`favouriteThing ${favouriteThing}`);
console.log(`voter ${voter}`);
