const focus: string = "TypeScript";
let week: number = 2;
const done: boolean = false;
const topics: string[] = ["Types", "Functions"];

// Inference: no annotation needed, TypeScript works it out
const title = "Week 2"; // inferred as string

function formatWeek(week: number, focus: string): string {
  return `Week ${week}: ${focus}`;
}

function isLongFocus(item: { focus: string }): boolean {
  return item.focus.length > 10;
}

console.log(formatWeek(week, focus), done, topics, title);