import {IncomingMessage, ServerResponse} from "http";
import { signUp, signIn, signOut } from "../controllers/auth.controller.ts";


export function handleAuthRoute(req: IncomingMessage, res: ServerResponse) {
    const url = req.url?.replace(/\$/, "") || "";

    if (url === "/auth/sign-up" && req.method === "POST") {
        let body = "";

        req.on("data", (chunk) => (
            body += chunk
        ))
        req.on("end", () => {
            const data = JSON.parse(body);
            signUp(data, res);
        });
    }

    if (url === "/auth/sign-in" && req.method === "POST") {
        let body = "";

        req.on("data", (chunk) => (
            body += chunk
        ))
        req.on("end", () => {
            const data = JSON.parse(body);
            signIn(data, res);
        });
    }

    if (url === "/users/sign-out" && req.method === "POST") {
        signOut(res);
    }
}

