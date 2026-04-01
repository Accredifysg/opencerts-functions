import middy from "@middy/core";
import cors from "@middy/http-cors";

const { getQueueNumber } = require("./documentService");

const handleQueueNumber = async () => {
  try {
    const { id, key } = await getQueueNumber();
    return {
      statusCode: 200,
      body: JSON.stringify({ id, key }),
      headers: { 
        "Content-Type": "application/json",
        "Strict-Transport-Security": "max-age=31536000",
      },
    };
  } catch (e) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: e.message }),
      headers: { 
        "Content-Type": "application/json",
        "Strict-Transport-Security": "max-age=31536000",
      },
    };
  }
};

export const handler = middy().use(cors()).handler(handleQueueNumber);
