import mysql from "mysql2/promise"
import dotenv from "dotenv";
import {Roles} from "../utils/libTypes.js";

export  const PORT = 3050;
export const DB = "mongodb+srv://konspirin_db_user:x2vFIm6KGi2TntYv@cluster0.uyebf6a.mongodb.net/library?appName=Cluster0"
export const ACCOUNT_DB = "mongodb+srv://konspirin_db_user:x2vFIm6KGi2TntYv@cluster0.uyebf6a.mongodb.net/readers_account?appName=Cluster0"

export const createSqlPool = () => {
    return mysql.createPool({
        host:process.env.SQL_HOST,
        port: +process.env.SQL_PORT!,
        user:process.env.SQL_USER || "root",
        password:process.env.SQL_PASSWORD,
        database:process.env.SQL_DB_NAME
    })
}

export const skipRoutesArr = ["POST/account", "POST/account/login"];

export const pathRoles = {
    // Account routes
    "GET/account/byId": [Roles.READER, Roles.ADMIN, Roles.LIBRARIAN],
    "DELETE/account": [Roles.SUPERVISOR],
    "PATCH/account/password": [Roles.READER, Roles.ADMIN, Roles.LIBRARIAN, Roles.USER],
    "PATCH/account/update": [Roles.READER, Roles.ADMIN, Roles.LIBRARIAN, Roles.USER],
    "PATCH/account/roles": [Roles.SUPERVISOR],
    "POST/account/login": [], // Public

    // Book routes
    "GET/api/books": [Roles.READER, Roles.ADMIN, Roles.LIBRARIAN, Roles.SUPERVISOR],
    "POST/api/books": [Roles.ADMIN, Roles.LIBRARIAN],
    "DELETE/api/books": [Roles.ADMIN, Roles.LIBRARIAN],
    "PATCH/api/books/pick": [Roles.READER],
    "PATCH/api/books/return": [Roles.READER],
    "GET/api/books/author": [Roles.READER, Roles.ADMIN, Roles.LIBRARIAN, Roles.SUPERVISOR],
}
