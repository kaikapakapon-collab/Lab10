import fs from "fs";
import path from "path";

export type User = { id: number; username: string; password: string };
export type TodoItem = { id: number; name: string };

export const seedUsers: User[] = [
  { id: 1, username: "user1", password: "password1" },
  { id: 2, username: "user2", password: "password2" },
];

const todosFilePath = path.join(__dirname, "todos.json");

export function getTodoItems(): TodoItem[] {
  try {
    const data = fs.readFileSync(todosFilePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function saveTodoItems(items: TodoItem[]) {
  fs.writeFileSync(todosFilePath, JSON.stringify(items, null, 2), "utf-8");
}

export function addTodo(name: string) {
  const todos = getTodoItems();
  const maxId = todos.reduce((m, it) => Math.max(m, it.id), 0);
  todos.push({ id: maxId + 1, name });
  saveTodoItems(todos);
}

export function deleteTodo(id: number) {
  let todos = getTodoItems();
  todos = todos.filter((it) => it.id !== id);
  saveTodoItems(todos);
}