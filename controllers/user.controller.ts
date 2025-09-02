import type { User } from "../models/user.model.js";
import { users } from "../models/user.model.js";
import crypto from "crypto";

export function createUser(req : any, res: any) {
    let body = "";

    req.on("data", (chunk : Buffer) => (
        body += chunk
    ));

    req.on("end", () => {
        const {name, email, password} = JSON.parse(body);
        const newUser : User = {
            id : crypto.randomUUID(),
            name,
            email,
            password,
        }
        users.push(newUser);

        res.writeHead(201, {
            "Content-Type": "application/json",
        });
        res.end(JSON.stringify({ message: "User created", user: newUser }));
    })
}

export function getUser(req : any, res : any) {
    res.writeHead(200, {
        "Content-Type": "application/json",
    })
    res.end(JSON.stringify({ users }));
};

export function updateUser(req : any, res : any) {
    let body = "";

    req.on("data", (chunk : Buffer) => (
        body += chunk
    ));

    req.on("end", () => {
        const {id, name, email, password} = JSON.parse(body);
        const user = users.find((u) => u.id === id);
        if (!user) {
            res.writeHead(404, {
                "Content-Type": "application/json",
            })
            res.end(JSON.stringify({ message: "User not found." }));
        }
        user!.name = name || user!.name;
        user!.email = email || user!.email;
        user!.password = password || user!.password;

        res.writeHead(201, {
            "Content-Type": "application/json",
        })

        res.end(JSON.stringify({ message: "User updated successfully." }));
    })

}

export function deleteUser(req : any, res : any) {
    let body = "";
    req.on("data", (chunk : Buffer) => (
        body += chunk
    ))
    req.on("end", () => {
        const {id} = JSON.parse(body);
        const index = users.findIndex((u) => u.id === id);
        if (index === -1) {
            res.writeHead(404, {
                "Content-Type": "application/json",
            })
            res.end(JSON.stringify({ message: "User not found." }));
        }
        users.splice(index,1)
        res.writeHead(201, {
            "Content-Type": "application/json",
        })
        res.end(JSON.stringify({ message: "User deleted successfully." }));
    })
}