import express from "express";
import {accountController} from "../controllers/AccountController.js";
import {bodyValidator} from "../middleware/bodyValidator.js";
import {
    ChangePassDtoJoiSchema,
    LoginJoiSchema,
    ReaderDtoJoiSchema,
    UpdateAccountJoiSchema
} from "../utils/joiSchemas.js";
import {AuthRequest, Roles} from "../utils/libTypes.js";
import {HttpError} from "../errorHandler/HttpError.js";

export const accountRouter = express.Router();

const controller = accountController;

// Public endpoint - no authentication needed
accountRouter.post('/', bodyValidator(ReaderDtoJoiSchema), controller.createAccount);

// Get account by ID - Admin, Librarian, or account owner with READER role
// Authorization middleware handles the permission check
accountRouter.get('/byId', controller.getAccountById);

// Delete account - SUPERVISOR only
// Authorization middleware handles the permission check
accountRouter.delete('/', controller.removeAccount);

// Change password - ONLY the account owner can do this
// Authorization middleware handles the permission check
accountRouter.patch('/password', bodyValidator(ChangePassDtoJoiSchema), controller.changePassword);

// Update account - Admin or account owner
// Authorization middleware handles the permission check
accountRouter.patch('/update', bodyValidator(UpdateAccountJoiSchema), controller.editAccount);

// Add role - SUPERVISOR only
// Authorization middleware handles the permission check
accountRouter.patch('/roles', controller.addRole);

// Public endpoint - no authentication needed
accountRouter.post('/login', bodyValidator(LoginJoiSchema), controller.login);
