import { Router } from "express";
import { obtenerAvances, evaluarAvance } from "../controllers/avancesController.js";

const router = Router();

// 📌 Listar avances
router.get("/", obtenerAvances);

// 📝 Evaluar avance
router.put("/:id/evaluar", evaluarAvance);

export default router;
