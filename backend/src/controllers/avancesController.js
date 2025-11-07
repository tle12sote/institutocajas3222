import { supabase } from "../config/supabaseClient.js";

// ============================
// 📌 LISTAR AVANCES (Supabase)
// ============================
export async function obtenerAvances(req, res) {
  const { data, error } = await supabase
    .from("avances")
    .select("id, numero, fecha, archivo_url, observaciones, nota, proyecto_id, proyectos ( titulo )")
    .order("fecha", { ascending: false });

  if (error) {
    console.log("❌ Error al obtener avances:", error);
    return res.status(500).json({ error: "Error al obtener avances" });
  }

  const resultado = data.map(a => ({
    id: a.id,
    proyecto: a.proyectos?.titulo ?? "Sin nombre",
    numero: a.numero,
    fecha: a.fecha ? new Date(a.fecha).toLocaleDateString() : "-",
    archivo_url: a.archivo_url,
    observaciones: a.observaciones ?? "-",
    nota: a.nota ?? "-"
  }));

  res.json(resultado);
}

// ============================
// 📝 EVALUAR AVANCE (Supabase)
// ============================
export async function evaluarAvance(req, res) {
  const { id } = req.params;
  const { nota, observaciones } = req.body;

  const { error } = await supabase
    .from("avances")
    .update({ nota, observaciones })
    .eq("id", id);

  if (error) {
    console.log("❌ Error al evaluar avance:", error);
    return res.status(500).json({ error: "Error al evaluar avance" });
  }

  res.json({ message: "✅ Avance evaluado correctamente" });
}
