import {AuthRequest, Roles} from "../utils/libTypes.js";
import {Response, NextFunction} from "express";
import {HttpError} from "../errorHandler/HttpError.js";

export const authorize = (pathRoles:Record<string, Roles[]>) => {
    return (req:AuthRequest, res:Response, next:NextFunction) => {
        const roles = req.roles;
        const route = req.method + req.path;

        // Skip authorization if route is not in pathRoles (shouldn't happen if config is correct)
        if(!pathRoles[route]) {
            return next();
        }

        // Check role-based authorization
        const hasRequiredRole = roles && roles.some(r => pathRoles[route].includes(r));

        // Special case: password change - ONLY account owner can do this
        if (route === "PATCH/account/password") {
            const targetId = req.body?.id;
            if (!targetId || !req.userId) {
                throw new HttpError(403, "Account owner only");
            }
            if (req.userId !== targetId) {
                throw new HttpError(403, "Only account owner can change their password");
            }
            return next();
        }

        // Special case: account update - admin or account owner
        if (route === "PATCH/account/update") {
            const targetId = +req.query.id!;
            const isAdmin = roles && roles.includes(Roles.ADMIN);
            const isOwner = req.userId === targetId;

            if (!isAdmin && !isOwner) {
                throw new HttpError(403, "Only admin or account owner can update account");
            }
            return next();
        }

        // Special case: get account by id - admin, librarian, or account owner with READER role
        if (route === "GET/account/byId") {
            const targetId = +req.query.id!;
            const isAdmin = roles && roles.includes(Roles.ADMIN);
            const isLibrarian = roles && roles.includes(Roles.LIBRARIAN);
            const isOwnerWithReader = req.userId === targetId && roles && roles.includes(Roles.READER);

            if (!isAdmin && !isLibrarian && !isOwnerWithReader) {
                throw new HttpError(403, "Not authorized to view this account");
            }
            return next();
        }

        // Default role-based authorization
        if (!hasRequiredRole) {
            throw new HttpError(403, "Insufficient permissions");
        }

        next();
    }
}
