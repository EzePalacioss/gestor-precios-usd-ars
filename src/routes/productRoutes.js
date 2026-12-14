import { Router } from "express";
import * as productController from "../controllers/productController.js"
const router = Router()

router.get('/categories', productController.getCategorias)
router.get('/search', productController.buscarProductos)
router.get('/', productController.getProductosGuardados)
router.post('/', productController.crearProducto)
router.get('/:id/history', productController.getHistorialProducto)
router.put('/:id', productController.actualizarProducto)
router.delete('/:id', productController.eliminarProducto)

export default router;