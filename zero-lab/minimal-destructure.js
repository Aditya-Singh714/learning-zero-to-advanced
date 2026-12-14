const item = { week: 3, focus: "Next.js", done: false };

// Without destructuring
const week = item.week;
const focus = item.focus;

// With destructuring
const { week: w, focus: f } = item;
const { done } = item;

console.log(w, f, done);

// Arrays: unpack by position
const [first, second] = ["Tooling", "TypeScript", "Next.js"];
console.log(first, second);

// Copy the object, changing one property
const updated = { ...item, done: true };

console.log(item.done);    // false
console.log(updated.done); // true

// Copy an array and add something
const weeks = [1, 2, 3];
const more = [...weeks, 4];

console.log(weeks); // [1, 2, 3]
console.log(more);  // [1, 2, 3, 4]

// Destructure right in the parameter list
const formatItem = ({ week, focus }) => `Week ${week}: ${focus}`;

const weeksPlan = [
  { week: 1, focus: "Tooling" },
  { week: 2, focus: "TypeScript" },
];

console.log(weeks.map(formatItem));