// 1. Function declaration
function formatWeek(week, focus) {
  return `Week ${week}: ${focus}`;
}

// 2. Arrow function
const formatWeekArrow = (week, focus) => `Week ${week}: ${focus}`;

console.log(formatWeek(1, "Tooling"));
console.log(formatWeekArrow(2, "TypeScript"));

const weeks = [
  { week: 1, focus: "Tooling", done: true },
  { week: 2, focus: "TypeScript", done: false },
  { week: 3, focus: "Next.js", done: false },
];

// map: transform every item into something new
const labels = weeks.map((item) => `Week ${item.week}: ${item.focus}`);

// filter: keep only items where the function returns true
const pending = weeks.filter((item) => !item.done);

console.log(labels);
console.log(pending);

const double = (n) => { n * 2 };        // returns undefined
const doubleOk = (n) => { return n * 2 }; // works