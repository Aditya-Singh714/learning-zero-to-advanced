type Status = "pending" | "done";

interface Todo {
  id: number;
  title: string;
  status: Status;
  note?: string; // optional
}

const todo: Todo = { id: 1, title: "Learn types", status: "pending" };

function describe(todo: Todo): string {
  return `#${todo.id} [${todo.status}] ${todo.title}`;
}

console.log(describe(todo));

function show(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase(); // here it's a string
  }
  return value.toFixed(2); // here it's a number
}

const todos: Todo[] = [
  { id: 1, title: "Learn types", status: "pending" },
  { id: 2, title: "Fix bug", status: "done", note: "Lesson 2" },
];

const pending = todos.filter((t) => t.status === "pending");
const titles = todos.map((t) => t.title);

console.log(pending.length, titles);