function isLongFocus(item) {
  return item.focus.length > 15;
}

const weekPlan = [
  { week: 1, focus: "JavaScript Basics" },
  { week: 2, focus: "DOM Manipulation" },
  { week: 3, focus: "Asynchronous JavaScript" },
  { week: 4, focus: "APIs and Fetch" },
  { week: 5, focus: "React Basics" },
  { week: 6, focus: "State Management" },
  { week: 7, focus: "Routing in React" },
  { week: 8, focus: "Advanced React Patterns" },
];

const longFocusItems = weekPlan.filter(isLongFocus);

const result = longFocusItems.map(
  (item) => `Week ${item.week} (${item.focus.length} chars)`,
);

console.log(result);
