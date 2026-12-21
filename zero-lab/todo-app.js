import {getTodos, describe} from "./todo-utils";

async function main() {
    const todos = await getTodos(5);
    console.log(todos.map(describe));
}

main();