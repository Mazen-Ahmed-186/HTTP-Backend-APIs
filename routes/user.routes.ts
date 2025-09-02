import { createUser, getUser, updateUser, deleteUser } from "../controllers/user.controller.js";


export const userRoutes = (req : any, res : any) => {
    const url = req.url;
    const method = req.method;

    if (url.startsWith("/users") && method === "GET") {
        return getUser(req, res);
    }
    if (url.startsWith("/users") && method === "POST") {
        return createUser(req, res);
    }
    if (url.startsWith("/users") && method === "PUT") {
        return updateUser(req, res);
    }
    if (url.startsWith("/users") && method === "DELETE") {
        return deleteUser(req, res);
    }
};