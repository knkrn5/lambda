import type { APIGatewayProxyEventV2 } from "aws-lambda";
import { access, readFile, writeFile } from "node:fs/promises";
import { todoBodySchema } from "./validators/bodyValidators";


const todoPath = "/tmp/todo.json";

export const handler = async (event: APIGatewayProxyEventV2) => {
  // const method = event.requestContext.http.method;
  try {
    let todos: unknown[] = [];
    todos = await access(todoPath)
      .then(() => readFile(todoPath, "utf8").then(JSON.parse))
      .catch((err) => {
        if (err.code === "ENOENT") return [];
        throw err;
      });
    switch (event.requestContext.http.method) {
      case "GET":
        if (!todos) {
          return {
            statusCode: 401,
            body: { message: "no todo data found" }
          }
        }
        return {
          statusCode: 200,
          body: JSON.stringify({ todoList: todos }),
        };
      case "POST":
        const parseResult = todoBodySchema.parse(JSON.parse(event.body || "{}"));

        let todo: unknown;
        try {
          todo = parseResult
        } catch {
          return {
            statusCode: 400,
            body: JSON.stringify({ message: "Request body must be valid JSON" }),
          };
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

    }
  } catch (err) {
    return {
      statusCode: 401,
      body: { message: "maybe file does not exits" }
    }
  }

};
