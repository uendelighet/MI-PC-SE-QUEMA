// Archivo: src/pages/LibrosPage.tsx

// Importa React y los hooks useState y useEffect para manejar estado y efectos secundarios.
import React, { useState, useEffect } from 'react';

// Importa la instancia de Supabase y los tipos Libro y Autor definidos en tu cliente.
import { supabase, type Libro, type Autor } from '../supabaseClient';

// Componente principal de la página de gestión de libros.
export const LibrosPage: React.FC = () => {

  // ----------------------------- ESTADOS -----------------------------

  // Lista de libros obtenida desde la base de datos.
  const [libros, setLibros] = useState<Libro[]>([]);

  // Lista de autores para popular el select del formulario.
  const [autores, setAutores] = useState<Autor[]>([]);

  // Los campos del formulario de creación/edición.
  const [titulo, setTitulo] = useState('');
  const [anioPublicacion, setAnioPublicacion] = useState<number | string>('');
  const [autorId, setAutorId] = useState('');

  // Estado para saber si estamos editando un libro existente.
  // Si es null, estamos creando uno nuevo.
  const [editingLibro, setEditingLibro] = useState<Libro | null>(null);


  // ----------------------------- FETCH GENERAL -----------------------------

  // Ejecuta ambos fetch al cargar la página.
  const fetchData = () => {
    fetchAutores();
    fetchLibros();
  };


  // ----------------------------- FETCH AUTORES -----------------------------

  // Obtiene todos los autores desde Supabase.
  const fetchAutores = async () => {
    const { data, error } = await supabase.from('autores').select('*');

    if (error) console.error('Error fetching autores:', error);
    else setAutores(data as Autor[]);
  };


  // ----------------------------- FETCH LIBROS -----------------------------

  // Obtiene los libros con JOIN al nombre del autor.
  const fetchLibros = async () => {

    // "autores(nombre)" significa:
    // "de la tabla autores, tráeme solo la columna nombre"
    const { data, error } = await supabase
      .from('libros')
      .select('*, autores(nombre)')
      .order('titulo', { ascending: true }); // Ordena alfabéticamente.

    if (error) {
      console.error('Error fetching libros:', error);
    } else {
      setLibros(data as Libro[]);
    }
  };


  // ----------------------------- USE EFFECT -----------------------------

  // Se ejecuta una sola vez cuando carga el componente.
  useEffect(() => {
    fetchData();
  }, []);


  // ----------------------------- SUBMIT (CREAR/EDITAR LIBRO) -----------------------------

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // El año lo convertimos a número.
    const anio = parseInt(anioPublicacion as string);

    // Si existe editingLibro, estamos editando uno existente.
    if (editingLibro) {
      // Actualiza ese libro en la tabla.
      const { error } = await supabase
        .from('libros')
        .update({ titulo, anio_publicacion: anio, autor_id: autorId })
        .eq('id', editingLibro.id);

      if (error) console.error('Error updating libro:', error);
      else setEditingLibro(null); // Salimos del modo edición.

    } else {
      // Si NO existe editingLibro → estamos creando uno nuevo.
      const { error } = await supabase
        .from('libros')
        .insert([{ titulo, anio_publicacion: anio, autor_id: autorId }]);

      if (error) console.error('Error creating libro:', error);
    }

    // Limpia los campos del formulario.
    setTitulo('');
    setAnioPublicacion('');
    setAutorId('');

    // Refresca la tabla de libros.
    fetchLibros();
  };


  // ----------------------------- ELIMINAR LIBRO -----------------------------

  const handleDelete = async (id: string) => {
    // Confirmación visual del navegador.
    if (window.confirm('¿Seguro que quieres eliminar este libro?')) {
      const { error } = await supabase
        .from('libros')
        .delete()
        .eq('id', id);

      if (error) console.error('Error deleting libro:', error);
      else fetchLibros(); // Vuelve a cargar los libros.
    }
  };


  // ----------------------------- EDITAR LIBRO -----------------------------

  // Cuando el usuario hace clic en "Editar", cargamos los datos en el formulario.
  const handleEdit = (libro: Libro) => {
    setEditingLibro(libro);
    setTitulo(libro.titulo);
    setAnioPublicacion(libro.anio_publicacion);
    setAutorId(libro.autor_id);
  };


  // ----------------------------- UI PRINCIPAL -----------------------------

  return (
    <div className="max-w-6xl mx-auto">
      
      {/* Título principal */}
      <h2 className="text-3xl font-bold mb-6 text-indigo-700">
        Gestión de Libros
      </h2>


      {/* ----------------------------- FORMULARIO ----------------------------- */}

      <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
        <form onSubmit={handleSubmit} className="space-y-4">

          <h3 className="text-xl font-semibold text-gray-800">
            {editingLibro ? 'Editar Libro' : 'Añadir Nuevo Libro'}
          </h3>

          {/* Campos en grilla */}
          <div className="grid grid-cols-3 gap-4">

            {/* Campo: Título */}
            <input
              type="text"
              placeholder="Título del Libro"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
              className="p-2 border border-gray-300 rounded-md"
            />

            {/* Campo: Año publicación */}
            <input
              type="number"
              placeholder="Año de Publicación"
              value={anioPublicacion}
              onChange={(e) => setAnioPublicacion(e.target.value)}
              required
              className="p-2 border text-right border-gray-300 rounded-md"
            />

            {/* Select: Autor */}
            <select
              value={autorId}
              onChange={(e) => setAutorId(e.target.value)}
              required
              className="p-2 border border-gray-300 rounded-md"
            >
              <option value="" disabled>Seleccionar Autor</option>

              {/* Genera las opciones dinámicamente */}
              {autores.map((autor) => (
                <option key={autor.id} value={autor.id}>
                  {autor.nombre}
                </option>
              ))}
            </select>

          </div>


          {/* Botones */}
          <div className="flex space-x-2">

            {/* Botón de submit (crear/editar) */}
            <button
              type="submit"
              disabled={!autorId}
              className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 disabled:opacity-50 transition duration-150"
            >
              {editingLibro ? 'Guardar Cambios' : 'Añadir Libro'}
            </button>

            {/* Botón cancelar edición */}
            {editingLibro && (
              <button
                type="button"
                onClick={() => {
                  setEditingLibro(null);
                  setTitulo('');
                  setAnioPublicacion('');
                  setAutorId('');
                }}
                className="px-4 py-2 bg-gray-400 text-white font-semibold rounded-md hover:bg-gray-500 transition duration-150"
              >
                Cancelar
              </button>
            )}
          </div>

        </form>
      </div>


      {/* ----------------------------- TABLA ----------------------------- */}

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">

        <table className="min-w-full divide-y divide-gray-200">

          {/* Encabezado */}
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Título
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Autor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Año
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>

          {/* Cuerpo */}
          <tbody className="bg-white divide-y divide-gray-200">

            {libros.map((libro) => (
              <tr key={libro.id}>

                {/* Título */}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {libro.titulo}
                </td>

                {/* Nombre del autor (viene del JOIN) */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {(libro.autores as { nombre: string })?.nombre || 'N/A'}
                </td>

                {/* Año */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {libro.anio_publicacion}
                </td>

                {/* Acciones */}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">

                  {/* Botón editar */}
                  <button
                    onClick={() => handleEdit(libro)}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    Editar
                  </button>

                  {/* Botón eliminar */}
                  <button
                    onClick={() => handleDelete(libro.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Eliminar
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};
