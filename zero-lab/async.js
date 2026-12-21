function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Start");
  await wait(5000);
  console.log("Five second later");
}

main();
console.log("This prints before 'Five second later'");

async function getTodos() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=3",
    );

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const todos = await response.json();
    return todos;
  } catch (error) {
    console.error("Could not load todos:", error.message);
    return [];
  }
}

const todos = await getTodos();
console.log(todos);

const items = [1, 2, 3];

async function run() {
  for (const n of items) {
    await wait(1000);
    console.log(n);
  }
  console.log("Done");
}

run();
