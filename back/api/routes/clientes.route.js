import { Router } from "express"
import * as clienteController from "../controllers/clientes.controller.js"
import { validateToken, validateRol } from "../../middlewares/auth.validate.js"
import { validateCliente } from "../../middlewares/clientes.validate.js"

const router = Router()
router.use(validateToken)
router.use(validateRol(["admin"]))

router.get("/api/clientes", clienteController.getClientes)
router.get("/api/clientes/:id", clienteController.getClienteById)
router.post("/api/clientes", validateCliente, clienteController.crearCliente)
router.put("/api/clientes/:id", validateCliente, clienteController.editarCliente)
router.delete("/api/clientes/:id", clienteController.eliminarCliente)
router.get("/api/clientes/:id/productos", clienteController.getProductosPorCliente)


export default router