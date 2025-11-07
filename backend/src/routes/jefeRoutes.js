import { Router } from "express";

// Controladores divididos
import { obtenerProyectosJefe, evaluarProyecto } from "../controllers/jefe/proyectosController.js";
import { obtenerAvances, evaluarAvance } from "../controllers/jefe/avancesController.js";
import { obtenerEvaluacionFinal } from "../controllers/jefe/evaluacionFinalController.js";
import { obtenerArticulos } from "../controllers/jefe/articulosController.js";
import { obtenerExposicion } from "../controllers/jefe/exposicionController.js";
import { obtenerEstadisticas } from "../controllers/jefe/estadisticasController.js";

const router = Router();

// 📌 PROYECTOS
router.get("/proyectos", obtenerProyectosJefe);
router.put("/proyectos/evaluar/:id", evaluarProyecto);

// 📊 ESTADÍSTICAS
router.get("/estadisticas", obtenerEstadisticas);

// 📝 AVANCES
router.get("/avances", obtenerAvances);
router.put("/avances/evaluar/:id", evaluarAvance);

// 🧾 EVALUACIÓN FINAL
router.get("/evaluacion-final", obtenerEvaluacionFinal);

// 📄 ARTÍCULOS CIENTÍFICOS
router.get("/articulos", obtenerArticulos);

// 🎤 EXPOSICIÓN & CERTIFICADO
router.get("/exposicion", obtenerExposicion);

export default router;
