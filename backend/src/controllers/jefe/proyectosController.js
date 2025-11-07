import { supabase } from "../../config/supabaseClient.js";

export async function obtenerProyectosJefe(req, res) {
  const { data: proyectos, error } = await supabase
    .from("proyectos")
    .select("*")
    .order("id", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });

  const { data: docentes } = await supabase
    .from("usuarios")
    .select("id, nombre, email");

  const resultado = proyectos.map(p => ({
    id: p.id,
    titulo: p.titulo,
    docente: docentes.find(d => d.id === p.docente_id)?.nombre ?? "Sin docente",
    estado: p.estado,
    nota: p.nota ?? "-",
    fecha: p.created_at ? new Date(p.created_at).toLocaleDateString() : "-"
  }));

  res.json(resultado);
}

export async function evaluarProyecto(req, res) {
  const { id } = req.params;
  const { estado, nota, observacion } = req.body;

  const { error } = await supabase
    .from("proyectos")
    .update({ estado, nota, observacion })
    .eq("id", id);

  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: "✅ Evaluación guardada" });
}
