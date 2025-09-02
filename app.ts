import * as http from "http";
import {handleAuthRoute} from "./routes/auth.routes.ts";

const server = http.createServer((req, res) => {
    if (req.url?.startsWith("/auth")) {
        handleAuthRoute(req, res);
    }
});

const PORT = 8000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
