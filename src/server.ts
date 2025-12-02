import express from 'express'
import {pathRoles, PORT, skipRoutesArr} from "./configurations/appConfig.js";
import {errorHandler} from "./errorHandler/errorHandler.js";
import {bookRouter} from "./routers/bookRouter.js";
import morgan from "morgan";
import * as fs from "node:fs";
import {accountRouter} from "./routers/accountRouter.js";
import {authenticate, skipRoutes} from "./middleware/authentication.js";
import {accountServiceMongo} from "./service/AccountServiceImplMongo.js";
import {authorize} from "./middleware/authorization.js";
//import dotenv from "dotenv";
export const launchServer = () => {
    const app = express();

    // app.listen(PORT, () => {
    //     console.log(`Server runs at http://localhost:${PORT}`);
    // })
    //dotenv.config();
    app.listen(process.env.PORT, () => {
        console.log(`Server runs at http://localhost:${process.env.PORT}`);
    })
    const logStream = fs.createWriteStream('app.log',{flags:'a'})
    //==================Middleware=================
    app.use(express.json())
    app.use(skipRoutes(skipRoutesArr))
    app.use(authenticate(accountServiceMongo))
    app.use(authorize(pathRoles))
    app.use(morgan('combined'))
    app.use(morgan('common', {stream: logStream}))
    //winston
    //pino
    //Log4js
    //===================Router====================
    app.use('/api/books', bookRouter);
    app.use('/account', accountRouter);
    app.use((req, res) => {
        res.status(404).send("Page not found")
    })

    //==================ErrorHandler===============
    app.use(errorHandler);

}
