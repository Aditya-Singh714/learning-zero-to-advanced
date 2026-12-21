export async function getTodos(limit) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos?_limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Could not load todos:", error.message);
    return [];
  }
}

export const describe = ({ id, title, completed }) =>
  `#${id} [${completed ? "done" : "pending"}] ${title}`;


