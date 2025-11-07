import {
  obtenerUsuarios,
  registrarUsuario,
  editarUsuario,
  eliminarUsuario,
  login
} from "../models/usuarioModel.js";

import jwt from "jsonwebtoken"; // ✅ SUBIDO ARRIBA

// ============================
// GET /usuarios
// ============================
export async function getUsuarios(req, res) {
  const { data, error } = await obtenerUsuarios();
  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
}

// ============================
// POST /usuarios
// ============================
export async function addUsuario(req, res) {
  const { data, error } = await registrarUsuario(req.body);
  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "✅ Usuario registrado correctamente" });
}

// ============================
// PUT /usuarios/:id
// ============================
export async function updateUsuario(req, res) {
  const { id } = req.params;
  const { data, error } = await editarUsuario(id, req.body);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: `✅ Usuario ${id} actualizado` });
}

// ============================
// DELETE /usuarios/:id
// ============================
export async function deleteUsuario(req, res) {
  const { id } = req.params;
  const { error } = await eliminarUsuario(id);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: `🗑️ Usuario ${id} eliminado` });
}

// ============================
// POST /usuarios/login
// ============================
export async function loginUsuario(req, res) {
  const { email, password } = req.body;
  const { data, error } = await login(email, password);

  if (error) return res.status(500).json({ error: error.message });

  if (!data || data.length === 0) {
    return res.status(401).json({ message: "❌ Credenciales incorrectas" });
  }

  const user = data[0];

  // 🔥 Generar Token JWT
 const token = jwt.sign(
  { id: user.id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

  // ✅ Respuesta al frontend
  return res.json({
    message: "✅ Login exitoso",
    user: {
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      role: user.role,
      token: token // 🚀 Ahora sí enviamos token
    }
  });
}
