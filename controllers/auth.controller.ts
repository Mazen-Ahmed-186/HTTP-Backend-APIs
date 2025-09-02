import type { User } from "../models/user.model.ts";
import { users } from "../models/user.model.ts";
import { ServerResponse } from "http";
import crypto from "crypto";

export function signUp(data: Partial<User> , res: ServerResponse) {
    try {
        // Basic validation

        if (!data.name || data.name.length < 4 ) {
            throw new Error("Name must be at least 4 characters long");
        }
        if (!data.email) {
            throw new Error("Email is required");
        }
        if (!data.password || data.password.length < 6) {
            throw new Error("Password must be at least 6 characters long");
        }

        // Email Format Validation
        const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailFormat.test(data.email)) {
            throw new Error("Email format is not valid");
        }

        // Check if the email already exist

        if (users.some(user => user.email === data.email)) {
            throw new Error("Email already exists");
        }

        if (users.some(user => user.name === data.name)) {
            throw new Error("Name already exists");
        }

        const newUser : User = {
            id: crypto.randomUUID(),
            name: data.name,
            email: data.email,
            password: data.password,
        };

        users.push(newUser);

        res.writeHead(200, {"Content-Type": "application/json"});

        res.end(JSON.stringify({
            message : "Signed Up Successfully",
            user: newUser,
        }));

    } catch (e) {
        throw new Error("Something went wrong during signing up");
    }
};

export function signIn(data: Partial<User> , res: ServerResponse) {
    try {
        if(!data.email || !data.password) {
            throw new Error("Email and Password are required");
        }

        const user = users.find(user => user.email === data.email);

        if (!user) {
            throw new Error("User doesn't exist");
        }

        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify({
            message : "Signed In Successfully",
            user,
        }))
    } catch (e) {
        throw new Error("Something went wrong during signing in");
    }
}

export function signOut( res: ServerResponse) {
    try {
        res.writeHead(200, { "Content-Type": "application/json" });

        res.end(JSON.stringify({
            message: "Signed out successfully"
        }));

    } catch (e) {
        throw new Error("Something went wrong during logging out");
    }
}
