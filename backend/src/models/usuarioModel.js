import { supabase } from "../config/supabaseClient.js";

// Obtener todos los usuarios
export async function obtenerUsuarios() {
  return await supabase.from("usuarios").select("*").order("id", { ascending: true });
}

// Registrar usuario
export async function registrarUsuario(usuario) {
  return await supabase.from("usuarios").insert([usuario]);
}

// Actualizar usuario
export async function editarUsuario(id, usuario) {
  return await supabase.from("usuarios").update(usuario).eq("id", id);
}

// Eliminar usuario
export async function eliminarUsuario(id) {
  return await supabase.from("usuarios").delete().eq("id", id);
}

// Login
export async function login(email, password) {
  return await supabase
    .from("usuarios")
    .select("*")
    .eq("email", email)
    .eq("password", password);
}
