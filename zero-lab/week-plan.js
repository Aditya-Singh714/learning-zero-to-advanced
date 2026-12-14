const weekPlan = [
  { week: 1, focus: "JavaScript Basics" },
  { week: 2, focus: "DOM Manipulation" },
  { week: 3, focus: "Asynchronous JavaScript" },
  { week: 4, focus: "APIs and Fetch" },
  { week: 5, focus: "React Basics" },
  { week: 6, focus: "State Management" },
  { week: 7, focus: "Routing in React" },
  { week: 8, focus: "Advanced React Patterns" }
];

for ( const plan of weekPlan ) {
    console.log(`Week ${plan.week}: Focus on ${plan.focus}`);
}