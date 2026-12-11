import { Router } from "express"
import * as productoController from "../controllers/productos.controller.js"
import { validateToken, validateRol } from "../../middlewares/auth.validate.js"
import { validateProducto } from "../../middlewares/productos.validate.js"


const router = Router()
router.use(validateToken)

router.get("/api/productos", productoController.getProductos)
router.get("/api/productos/:id", productoController.getProductoById)

router.post("/api/productos", validateRol(["admin"]), validateProducto, productoController.saveProducto)
router.put("/api/productos/:id", validateRol(["admin"]), validateProducto, productoController.replaceProducto)
router.delete("/api/productos/:id", validateRol(["admin"]), productoController.deleteProducto)


export default router
