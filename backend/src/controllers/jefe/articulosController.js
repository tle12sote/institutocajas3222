import { supabase } from "../../config/supabaseClient.js";

export async function obtenerArticulos(req, res) {
  const { data, error } = await supabase
    .from("proyectos")
    .select("id, titulo, articulo_url, docente_id");

  if (error) return res.status(500).json({ error: "Error al obtener artículos" });

  const proyectosConArticulo = data.filter(p => p.articulo_url);

  const { data: docentes } = await supabase.from("usuarios").select("id, nombre");

  const respuesta = proyectosConArticulo.map(p => ({
    id: p.id,
    titulo: p.titulo,
    docente: docentes.find(d => d.id === p.docente_id)?.nombre ?? "Sin docente",
    articulo_url: p.articulo_url,
  }));

  res.json(respuesta);
}
