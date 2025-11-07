import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js";
import avancesRoutes from "./src/routes/avancesRoutes.js";

const PORT = process.env.PORT || 4000;

// ✅ Solo rutas adicionales
app.use("/avances", avancesRoutes);

app.listen(PORT, () => {
  console.log(`✅ Servidor backend escuchando en http://localhost:${PORT}`);
});
