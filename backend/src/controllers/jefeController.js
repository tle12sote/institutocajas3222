import { supabase } from "../config/supabaseClient.js";

// ============================
// 📌 Obtener proyectos para el Jefe
// ============================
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

// ============================
// 📝 Evaluar proyecto
// ============================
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

// ============================
// 📊 Estadísticas
// ============================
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

// ============================
// 📌 LISTAR AVANCES
// ============================
export async function obtenerAvances(req, res) {
  const { data, error } = await supabase
    .from("avances")
    .select("id, numero, fecha, archivo_url, observaciones, nota, proyectos(titulo)")
    .order("fecha", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });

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
// 📝 EVALUAR AVANCE
// ============================
export async function evaluarAvance(req, res) {
  const { id } = req.params;
  const { nota, observaciones } = req.body;

  const { error } = await supabase
    .from("avances")
    .update({ nota, observaciones })
    .eq("id", id);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "✅ Avance evaluado correctamente" });
}

// ============================
// 🧾 EVALUACIÓN FINAL
// ============================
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
    nota: p.nota ?? "-"
  }));

  res.json(resultado);
}


// ============================
// 📄 ARTÍCULOS CIENTÍFICOS
// ============================
export async function obtenerArticulos(req, res) {
  const { data, error } = await supabase
    .from("proyectos")
    .select("id, titulo, articulo_url, docente_id");

  if (error) {
    console.log("❌ Error artículos:", error);
    return res.status(500).json({ error: "Error al obtener artículos" });
  }

  // Si no tiene artículo, NO se muestra
  const proyectosConArticulo = data.filter(p => p.articulo_url && p.articulo_url !== "");

  // Obtener docentes
  const { data: docentes } = await supabase
    .from("usuarios")
    .select("id, nombre");

  const respuesta = proyectosConArticulo.map(p => ({
    id: p.id,
    titulo: p.titulo,
    docente: docentes.find(d => d.id === p.docente_id)?.nombre ?? "Sin docente",
    articulo_url: p.articulo_url
  }));

  res.json(respuesta);
}


// ============================
// 🎤 EXPOSICIÓN & CERTIFICADOS
// ============================
export async function obtenerExposicion(req, res) {
  const { data, error } = await supabase
    .from("proyectos")
    .select("id, titulo, nota, resultado_final, certificado_url, docente_id");

  if (error) {
    console.log("❌ Error exposición:", error);
    return res.status(500).json({ error: "Error al obtener exposición" });
  }

  // Obtener docentes
  const { data: docentes } = await supabase
    .from("usuarios")
    .select("id, nombre");

  const respuesta = data.map(p => ({
    id: p.id,
    titulo: p.titulo,
    docente: docentes.find(d => d.id === p.docente_id)?.nombre ?? "Sin docente",
    nota: p.nota ?? "-",
    certificado_url: p.certificado_url ?? ""
  }));

  res.json(respuesta);
}

// ============================
// ✅ CAMBIAR ESTADO DEL PROYECTO (Aprobado / Observado / Rechazado)
// ============================
export async function actualizarEstadoProyecto(req, res) {
  const { id } = req.params;
  const { estado, observaciones } = req.body;

  const { error } = await supabase
    .from("proyectos")
    .update({
      estado: estado,
      observaciones_jefe: observaciones
    })
    .eq("id", id);

  if (error) {
    console.log("❌ Error al actualizar estado:", error);
    return res.status(500).json({ error: "Error al actualizar estado" });
  }

  res.json({ message: "✅ Estado actualizado correctamente" });
}
