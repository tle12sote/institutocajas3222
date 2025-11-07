import { supabase } from "../config/supabaseClient.js";

export async function obtenerProyectos(req, res) {
  const { data, error } = await supabase
    .from("proyectos")
    .select("*")
    .order("id", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}

export async function registrarProyecto(req, res) {
  try {
    const user = req.user;

    if (!user || !user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }

    // URL del archivo subido
    let archivo_url = null;
    if (req.file) {
      archivo_url = `${process.env.BASE_URL}/uploads/${req.file.filename}`;
    }

    // LOS CAMPOS QUE ESTÁS RECIBIENDO DEL FORM
    const {
      titulo,
      tipo,
      linea,
      integrantes,
      beneficiarios,
      fechaInicio,
      fechaFin,
      descripcion
    } = req.body;

    console.log("✅ Guardando en la base...");

    const { data, error } = await supabase.from("proyectos").insert([
      {
        titulo,
        tipo_investigacion: tipo,        // ✅ nombre correcto en la BD
        linea_investigacion: linea,       // ✅ nombre correcto en la BD
        integrantes,
        beneficiarios,
        fecha_inicio: fechaInicio,        // ✅ coincide con BD
        fecha_fin: fechaFin,              // ✅ coincide con BD
        archivo_url,                      // ✅ guarda el PDF
        observaciones: descripcion || "", // opcional
        docente_id: user.id,              // 🔥 GUARDANDO DOCENTE
        estado: "Pendiente"
      }
    ]);

    if (error) {
      console.error("❌ ERROR SUPABASE:", error);
      return res.status(500).json({ error: error.message });
    }

    console.log("✅ Insert correcto:", data);
    res.json({ message: "✅ Proyecto registrado correctamente", data });

  } catch (err) {
    console.error("❌ Error inesperado:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function editarProyecto(req, res) {
  const { id } = req.params;
  const { error } = await supabase.from("proyectos").update(req.body).eq("id", id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: "✅ Proyecto actualizado" });
}

export async function eliminarProyecto(req, res) {
  const { id } = req.params;
  const { error } = await supabase.from("proyectos").delete().eq("id", id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: "🗑️ Proyecto eliminado" });
}

export async function obtenerProyectosPorDocente(req, res) {
  const { docente_id } = req.query;
  const { data, error } = await supabase.from("proyectos").select("*").eq("docente_id", docente_id);
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}
