import express from "express";
import {
  obtenerProyectosAprobados,
  aprobarProyectoFinal,
  rechazarProyectoFinal,
  registrarResolucion
} from "../controllers/directorController.js";

const router = express.Router();

router.get("/proyectos", obtenerProyectosAprobados);
router.put("/aprobar/:id", aprobarProyectoFinal);
router.put("/rechazar/:id", rechazarProyectoFinal);
router.put("/resolucion/:id", registrarResolucion);

export default router;
