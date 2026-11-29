import type { APIGatewayProxyEventV2 } from "aws-lambda";
import { readFile, writeFile } from "node:fs/promises";

const todoPath = "/tmp/todo.json";

export const handler = async (event: APIGatewayProxyEventV2) => {
  let todos: unknown[] = [];
  try {
    todos = JSON.parse(await readFile(todoPath, "utf8"));
    if (!todos) {
      return {
        statusCode: 401,
        body: { message: "no todo data found" }
      }
    }

  } catch (err) {
    return {
      statusCode: 401,
      body: { message: "maybe file does not exits" }
    }
  }

  if (event.requestContext.http.method === "GET") {
    return {
      statusCode: 200,
      body: JSON.stringify({ message: todos }),
    };

  }

  if (event.requestContext.http.method !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method not allowed" }),
    };
  }

  if (!event.body) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Request body is required" }),
    };
  }

  let todo: unknown;
  try {
    todo = JSON.parse(event.body);
  } catch {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Request body must be valid JSON" }),
    };
  }

  // let todos: unknown[] = [];
  try {
    todos = JSON.parse(await readFile(todoPath, "utf8"));
    if (!Array.isArray(todos)) {
      todos = [];
    }
  } catch {
    // The file does not exist in this Lambda environment yet.
  }

  todos.push(todo);
  await writeFile(todoPath, JSON.stringify(todos, null, 2), "utf8");

  return {
    statusCode: 201,
    body: JSON.stringify({
      message: "Todo saved temporarily",
      todo,
    }),
  };
};
