import { supabase } from "../../config/supabaseClient.js";

export async function obtenerExposicion(req, res) {
  const { data, error } = await supabase
    .from("proyectos")
    .select("id, titulo, nota, resultado_final, certificado_url, docente_id");

  if (error) return res.status(500).json({ error: "Error al obtener exposición" });

  const { data: docentes } = await supabase.from("usuarios").select("id, nombre");

  const respuesta = data.map(p => ({
    id: p.id,
    titulo: p.titulo,
    docente: docentes.find(d => d.id === p.docente_id)?.nombre ?? "Sin docente",
    nota: p.nota ?? "-",
    certificado_url: p.certificado_url ?? "",
  }));

  res.json(respuesta);
}
