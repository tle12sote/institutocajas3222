import { supabase } from "../config/supabaseClient.js";


// ✅ Listar proyectos aprobados por jefe
export async function obtenerProyectosAprobados(req, res) {
  const { data, error } = await supabase
    .from("proyectos")
    .select("*")
    .eq("estado", "Aprobado");

  if (error) return res.status(500).json(error);
  res.json(data);
}

// ✅ Rechazar Final
export async function rechazarProyectoFinal(req, res) {
  const { id } = req.params;

  const { error } = await supabase
    .from("proyectos")
    .update({ resultado_final: "Rechazado Final", fecha_director: new Date() })
    .eq("id", id);

  if (error) return res.status(500).json(error);
  res.json({ message: "❌ Proyecto Rechazado Final" });
}

// ✅ Aprobar Final con resultado
export async function aprobarProyectoFinal(req, res) {
  const { id } = req.params;

  const { error } = await supabase
    .from("proyectos")
    .update({ resultado_final: "Aprobado Final", fecha_director: new Date() })
    .eq("id", id);

  if (error) return res.status(500).json(error);
  res.json({ message: "✅ Proyecto Aprobado Final" });
}

// ✅ Guardar Resolución
export async function registrarResolucion(req, res) {
  const { id } = req.params;
  const { numero, fecha, comentario } = req.body;

  const { error } = await supabase
    .from("proyectos")
    .update({
      resolucion_numero: numero,
      resolucion_fecha: fecha,
      resolucion_comentario: comentario,
    })
    .eq("id", id);

  if (error) return res.status(500).json(error);
  res.json({ message: "✅ Resolución registrada" });
}
