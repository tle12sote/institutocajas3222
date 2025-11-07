import express from "express";
import cors from "cors";

// Rutas
import directorRoutes from "./routes/directorRoutes.js";
import proyectoRoutes from "./routes/proyectoRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import logRoutes from "./routes/logRoutes.js";
import jefeRoutes from "./routes/jefeRoutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// ✅ Rutas API
app.use("/director", directorRoutes);
app.use("/proyectos", proyectoRoutes);
app.use("/logs", logRoutes);
app.use("/usuarios", usuarioRoutes);
app.use("/jefe", jefeRoutes);

// ✅ Ruta básica para comprobar servidor encendido
app.get("/", (req, res) => {
  res.send("✅ Servidor Backend UPLA funcionando correctamente.");
});

// ✅ Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ message: "❌ Ruta no encontrada" });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor backend escuchando en http://localhost:${PORT}`);
});

export default app;
