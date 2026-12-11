import { Router } from "express"
import * as usersController from "../controllers/users.controller.js"
import { validateRegister, validateLogin } from "../../middlewares/users.validate.js"

const router = Router()

router.post("/api/users/register", validateRegister, usersController.registrarUsuario)

router.post("/api/users/login", validateLogin, usersController.loginUsuario)

export default router
