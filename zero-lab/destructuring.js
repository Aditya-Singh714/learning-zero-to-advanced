const weekPlan = [
  { week: 1, focus: "Tooling", done: false },
  { week: 2, focus: "TypeScript", done: false },
  { week: 3, focus: "React", done: false },
];

function markDone(item) {
  return { ...item, done: true };
}

const updatedPlan = weekPlan.map((item) =>
  item.week === 2 ? markDone(item) : item,
);

const describe = ({ week, focus, done }) =>
  `Week ${week}: ${focus} [${done ? "done" : "pending"}]`;

console.log("Original Week Plan:");
console.log(weekPlan);

console.log("Updated Week Plan:");
console.log(updatedPlan.map(describe));
