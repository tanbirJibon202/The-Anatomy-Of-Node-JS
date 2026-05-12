import { createServer } from "node:http";
import { sendResponse } from "./utils";
import { orderRoute } from "./routes/order.route";
import type { Req } from "./types";

const server = createServer(async (req, res) => {
  // res.writeHead(200, { "Content-Type": "application/json" });
  // res.end(JSON.stringify({ message: "hello" }));
  const url = req.url ?? "/";
  // console.log(url);
  if (url === "/") {
    return sendResponse(res, { message: "Welcome to our Foodi server" }, 200);
  }

  if (url.startsWith("/order")) {
    await orderRoute(req as Req, res);
    return
  }

  return sendResponse(res, { message: "Not Found" }, 400);
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
