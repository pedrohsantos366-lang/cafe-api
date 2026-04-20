import { Router } from "express";
import { cancelarPedido, deletePedido, getFaturamento, getPedidos, patchStatus, postPedido, putPedido } from "../controllers/PedidoController.js";


const router = Router();

router.get("/", getPedidos);
router.post("/", postPedido);
router.delete("/:id", deletePedido);
router.patch("/:id", patchStatus);
router.put("/:id", putPedido);
router.get("/relatorio", getFaturamento);
router.patch("/:id/cancelar", cancelarPedido);

export const pedidoRoutes = router;