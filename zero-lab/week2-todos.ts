type Status = "pending" | 'in-progress' | "done";

interface Todo {
    id: number;
    title: string;
    status: Status;
    note?: string; // optional
}

const todos: Todo[] = [
    {id: 1, title: "Learn types", status: "pending"},
    {id: 2, title: "Fix bug", status: "done", note: "Lesson 2"},
    {id: 3, title: "Write tests", status: "in-progress"},
    {id: 4, title: "Deploy app", status: "pending", note: "Lesson 3"}
]

function countByStatus(todos: Todo[], status: Status): number {
    return todos.filter((t) => t.status === status).length;
}

function describe(todo: Todo): string {
    return `#${todo.id} [${todo.status}] ${todo.title}${todo.note ? ` (${todo.note})` : ""}`;
}

const statuses: Status[] = ["pending", "in-progress", "done"];

for (const status of statuses) {
    console.log(`${status}: ${countByStatus(todos, status)}`);
}

for (const todo of todos) {
    console.log(describe(todo));
}