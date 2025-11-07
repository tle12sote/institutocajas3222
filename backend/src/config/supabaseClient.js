import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://amjgidmzlrefhgvrejhg.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFtamdpZG16bHJlZmhndnJlamhnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEzMTc0MDIsImV4cCI6MjA3Njg5MzQwMn0.eZaDEMH_qkMHbTY-Xyuvkn8Q9mvf47bIxNtV-vJjk3g"
);
