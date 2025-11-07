import { supabase } from "../../config/supabaseClient.js";

export async function obtenerEvaluacionFinal(req, res) {
  const { data, error } = await supabase
    .from("proyectos")
    .select("id, titulo, estado, nota, docentes:usuarios(nombre)")
    .order("id", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });

  const resultado = data.map(p => ({
    id: p.id,
    titulo: p.titulo,
    docente: p.docentes?.nombre ?? "Sin docente",
    estado: p.estado,
    nota: p.nota ?? "-",
  }));

  res.json(resultado);
}
