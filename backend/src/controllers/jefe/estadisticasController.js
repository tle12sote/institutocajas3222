import { supabase } from "../../config/supabaseClient.js";

export async function obtenerEstadisticas(req, res) {
  const { data, error } = await supabase.from("proyectos").select("estado");
  if (error) return res.status(500).json({ error: error.message });

  res.json({
    pendientes: data.filter(p => p.estado === "Pendiente").length,
    aprobados: data.filter(p => p.estado === "Aprobado").length,
    observados: data.filter(p => p.estado === "Observado").length,
    rechazados: data.filter(p => p.estado === "Rechazado").length
  });
}
