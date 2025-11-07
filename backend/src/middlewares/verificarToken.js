import jwt from "jsonwebtoken";

export function verificarToken(req, res, next) {
  const header = req.headers.authorization; // ← toma el header correcto

  if (!header) {
    return res.status(401).json({ message: "No se envió token" });
  }

  const token = header.split(" ")[1]; // "Bearer <token>"

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // guardamos el usuario
    next(); // continuar ruta
  } catch (error) {
    return res.status(401).json({ message: "Token inválido" });
  }
}
