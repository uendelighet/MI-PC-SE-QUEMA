import { createClient } from '@supabase/supabase-js'

// Reemplazas con tus credenciales de Supabase (URL del proyecto)
const supabaseUrl = 'https://ppndfxttzbqyphxyzqct.supabase.co' 

// Clave pública anónima (permite operaciones seguras desde el cliente)
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwbmRmeHR0emJxeXBoeHl6cWN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwOTE1ODMsImV4cCI6MjA3OTY2NzU4M30.xP4Fd81Nl6ViiqkTDvIVrLRLSVLXbhDjr7T2xuiWOiE'

// Crea una instancia del cliente Supabase.
// Este objeto "supabase" se usa para hacer todas las consultas
// (select, insert, update, delete → CRUD)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ---------------------------------------------------------------------------
// TIPOS: Sirven solo para darle forma a los datos en TypeScript.
// No afectan la ejecución, solo el autocompletado y validación.
// ---------------------------------------------------------------------------

// Representa un autor según la estructura en la BD
export interface Autor {
  id: string              // ID único asignado por Supabase
  nombre: string          // Nombre del autor
  nacionalidad: string | null  // Puede venir como string o null
}

// Representa un libro según tu tabla en Supabase
export interface Libro {
  id: string               // ID del libro
  titulo: string           // Título del libro
  anio_publicacion: number // Año de publicación
  autor_id: string         // Relación: ID del autor al que pertenece

  // Campo opcional usado para hacer JOIN automático con la tabla autores
  // Supabase puede devolver este objeto cuando haces select con relaciones
  autores?: Autor          // Permite acceder a los datos del autor directamente
}
