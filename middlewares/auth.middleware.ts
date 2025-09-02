import {ServerResponse} from "http";

export function handleError(res: ServerResponse, error: Error | string) {
    res.writeHead(400, {"Content-Type": "application/json"} );
    res.end(JSON.stringify({
        error: typeof error === "string" ? error : error.message || "Something went wrong",
    }));
}