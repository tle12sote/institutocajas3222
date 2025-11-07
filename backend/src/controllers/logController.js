import { obtenerLogs, registrarLog } from "../models/logModel.js";

// Obtener logs
export async function getLogs(req, res) {
  const { data, error } = await obtenerLogs();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}

// Registrar log (para usar desde login / creación de usuario / evaluación)
export async function addLog(req, res) {
  const { usuario, accion } = req.body;
  const { error } = await registrarLog(usuario, accion);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: "✅ Log registrado" });
}
