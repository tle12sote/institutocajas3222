import express from "express";
import {
  getUsuarios,
  addUsuario,
  updateUsuario,
  deleteUsuario,
  loginUsuario
} from "../controllers/usuarioController.js";

const router = express.Router();

// CRUD Usuarios
router.get("/", getUsuarios);
router.post("/", addUsuario);
router.put("/:id", updateUsuario);
router.delete("/:id", deleteUsuario);

// ✅ Ruta de Login
router.post("/login", loginUsuario);

export default router;
