import { supabase } from "../config/supabaseClient.js";

export async function obtenerLogs() {
  return await supabase
    .from("logs")
    .select("*")
    .order("fecha", { ascending: false });
}

export async function registrarLog(usuario, accion) {
  return await supabase
    .from("logs")
    .insert([{ usuario, accion }]);
}
