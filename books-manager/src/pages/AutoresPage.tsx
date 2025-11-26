// Archivo: src/pages/AutoresPage.tsx

// Importamos React y dos hooks clave:
// - useState: para manejar valores que cambian (inputs, estado de edición, etc.)
// - useEffect: para ejecutar acciones al montar el componente, como traer datos
import React, { useState, useEffect } from 'react';

// Importamos nuestro cliente de Supabase y el tipo Autor para tipado fuerte.
import { supabase, type Autor } from '../supabaseClient';

// Componente principal de la página de Autores
export const AutoresPage: React.FC = () => {
  
  // Lista de autores obtenidos desde la base de datos
  const [autores, setAutores] = useState<Autor[]>([]);
  
  // Campos del formulario (crear/editar)
  const [nombre, setNombre] = useState('');
  const [nacionalidad, setNacionalidad] = useState('');
  
  // Autor actualmente en edición. Si es null → estamos creando uno nuevo
  const [editingAutor, setEditingAutor] = useState<Autor | null>(null);

  // ==============================
  //   FUNCIÓN PARA TRAER AUTORES
  // ==============================
  const fetchAutores = async () => {
    // Pedimos todos los autores y los ordenamos por nombre
    const { data, error } = await supabase
      .from('autores')
      .select('*')
      .order('nombre', { ascending: true });
    
    if (error) {
      console.error('Error fetching autores:', error);
    } else {
      // Guardamos los autores en el estado para renderizarlos
      setAutores(data as Autor[]);
    }
  };

  // useEffect — se ejecuta una vez al cargar la página
  useEffect(() => {
    fetchAutores(); // Obtenemos los autores al inicio
  }, []);

  // ==================================================
  //   CREAR o ACTUALIZAR AUTOR (según editingAutor)
  // ==================================================
  const handleSubmit = async (e: React.FormEvent) => {
    // Prevenimos el recargo de página
    e.preventDefault();

    if (editingAutor) {
      // ----------------------
      //     🔄 ACTUALIZAR
      // ----------------------
      const { error } = await supabase
        .from('autores')
        .update({ nombre, nacionalidad })
        .eq('id', editingAutor.id); // Condición: coincidir con el autor seleccionado
      
      if (error) console.error('Error updating autor:', error);
      else setEditingAutor(null); // Salimos del modo edición

    } else {
      // ----------------------
      //     ➕ CREAR
      // ----------------------
      const { error } = await supabase
        .from('autores')
        .insert([{ nombre, nacionalidad }]); // Insertamos un nuevo autor
      
      if (error) console.error('Error creating autor:', error);
    }

    // Limpiar formulario
    setNombre('');
    setNacionalidad('');

    // Refrescar la lista
    fetchAutores();
  };

  // ==============================
  //       ELIMINAR AUTOR
  // ==============================
  const handleDelete = async (id: string) => {
    // Confirmación de usuario
    if (window.confirm('¿Seguro que quieres eliminar este autor?')) {
      const { error } = await supabase
        .from('autores')
        .delete()
        .eq('id', id); // Borrar según ID
      
      if (error) console.error('Error deleting autor:', error);
      else fetchAutores();
    }
  };

  // ==============================
  //       EDITAR AUTOR
  // ==============================
  const handleEdit = (autor: Autor) => {
    // Modo edición → cargamos los valores del autor seleccionado
    setEditingAutor(autor);
    setNombre(autor.nombre);
    setNacionalidad(autor.nacionalidad || '');
  };

  // ==============================
  //           RENDER
  // ==============================
  return (
    <div className="max-w-4xl mx-auto">
      
      {/* Título principal */}
      <h2 className="text-3xl font-bold mb-6 text-indigo-700">
        Gestión de Autores
      </h2>

      {/* ==========================
          FORMULARIO DE AUTOR
      =========================== */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
        
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Título del formulario (cambia si editas) */}
          <h3 className="text-xl font-semibold text-gray-800">
            {editingAutor ? 'Editar Autor' : 'Añadir Nuevo Autor'}
          </h3>

          {/* Inputs del formulario */}
          <div className="flex space-x-4">

            {/* Input nombre */}
            <input
              type="text"
              placeholder="Nombre del Autor"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            />

            {/* Input nacionalidad (opcional) */}
            <input
              type="text"
              placeholder="Nacionalidad (Opcional)"
              value={nacionalidad}
              onChange={(e) => setNacionalidad(e.target.value)}
              className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            />

          </div>

          {/* Botones */}
          <div className="flex space-x-2">

            {/* Enviar (Crear o Guardar Cambios) */}
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition duration-150"
            >
              {editingAutor ? 'Guardar Cambios' : 'Añadir Autor'}
            </button>

            {/* Acciones cuando estás editando */}
            {editingAutor && (
              <button
                type="button"
                onClick={() => {
                  // Cancelar edición → reset form
                  setEditingAutor(null);
                  setNombre('');
                  setNacionalidad('');
                }}
                className="px-4 py-2 bg-gray-400 text-white font-semibold rounded-md hover:bg-gray-500 transition duration-150"
              >
                Cancelar
              </button>
            )}
          </div>

        </form>
      </div>

      {/* ==========================
          TABLA DE AUTORES
      =========================== */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">

        <table className="min-w-full divide-y divide-gray-200">

          {/* Encabezados */}
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nombre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nacionalidad
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>

          {/* Filas de autores */}
          <tbody className="bg-white divide-y divide-gray-200">
            {autores.map((autor) => (
              <tr key={autor.id}>

                {/* Nombre */}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {autor.nombre}
                </td>

                {/* Nacionalidad (si no tiene → N/A) */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {autor.nacionalidad || 'N/A'}
                </td>

                {/* Botones Editar / Eliminar */}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">

                  <button
                    onClick={() => handleEdit(autor)}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => handleDelete(autor.id)}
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
