import type { APIGatewayProxyEventV2 } from "aws-lambda";

import data from "./todo.json";
import { writeFile } from "fs/promises";


const todaData = data as any[];

export const handler = async (event: APIGatewayProxyEventV2) => {
  // console.log("event logs", event);
  const reqContext = event.requestContext;
  const reqBody = event.body;

  if (reqContext.http.method.toLowerCase() === "post") {
    data.push(reqBody);
    await writeFile("./todo.json", todaData, "utf-8");
  }
  return {
    statusCode: 200,
    body: JSON.stringify({
      reqData: reqContext,
      reqBody: reqBody
    }),
  }
}
