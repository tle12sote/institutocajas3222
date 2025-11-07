import { supabase } from "../config/supabaseClient.js";


export async function getProyectos() {
  return await supabase
    .from("proyectos")
    .select("*")
    .order("id", { ascending: false });
}

export async function createProyecto(data) {
  return await supabase.from("proyectos").insert([data]);
}

export async function updateProyecto(id, data) {
  return await supabase
    .from("proyectos")
    .update(data)
    .eq("id", id);
}

export async function deleteProyecto(id) {
  return await supabase
    .from("proyectos")
    .delete()
    .eq("id", id);
}

export async function obtenerProyectosPendientes() {
  return await supabase
    .from("proyectos")
    .select("id, titulo, descripcion, archivo_pdf, estado, creado_en, docente")
    .order("creado_en", { ascending: false });
}
