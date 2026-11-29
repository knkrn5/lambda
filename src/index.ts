import type { APIGatewayProxyEventV2 } from "aws-lambda";
import { data } from "./utils/data";

export const handler = async (event: APIGatewayProxyEventV2) => {
  console.log("event logs", event);
  return {
    statusCode: 200,
    body: JSON.stringify({
      node: process.version,
      ...data
    }),
  }
}
