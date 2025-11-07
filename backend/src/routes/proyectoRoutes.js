import express from "express";
import {
  obtenerProyectos,
  registrarProyecto,
  editarProyecto,
  eliminarProyecto,
  obtenerProyectosPorDocente
} from "../controllers/proyectoController.js";
import subirArchivo from "../middlewares/subirArchivo.js";
import { verificarToken } from "../middlewares/verificarToken.js"; // ✅ AÑADIDO

const router = express.Router();

// ==========================
// 📦 LISTAR PROYECTOS
// ==========================
router.get("/", verificarToken, (req, res) => {  // ✅ PROTEGIDO
  const { docente_id } = req.query;
  if (docente_id) return obtenerProyectosPorDocente(req, res);
  return obtenerProyectos(req, res);
});

// ==========================
// 📥 REGISTRAR PROYECTO (con archivo)
// ==========================
router.post("/", verificarToken, subirArchivo, registrarProyecto); // ✅ PROTEGIDO

// ==========================
// ✏️ EDITAR PROYECTO
// ==========================
router.put("/:id", verificarToken, editarProyecto); // ✅ PROTEGIDO

// ==========================
// 🗑️ ELIMINAR PROYECTO
// ==========================
router.delete("/:id", verificarToken, eliminarProyecto); // ✅ PROTEGIDO

export default router;
