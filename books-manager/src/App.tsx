// Importamos componentes desde react-router-dom, que es la librería estándar
// de React para manejar navegación sin recargar la página.
//
// BrowserRouter: envuelve toda la aplicación y habilita el uso de rutas.
// Routes: contenedor que agrupa todas las rutas.
// Route: definición de una ruta (URL) y qué componente muestra.
// Link: crea enlaces internos sin recargar la página.
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Importamos las páginas de la aplicación.
// Cada una representa una pantalla con su propio contenido.
import { LibrosPage } from './pages/LibrosPage';
import { AutoresPage } from './pages/AutoresPage';

// Importamos estilos globales opcionales.
import './App.css'


/**
 * Componente principal de la aplicación.
 * Aquí definimos:
 *   - La estructura visual básica (nav + contenido)
 *   - Las rutas disponibles
 *   - Los enlaces del menú de navegación
 */
function App() {
  return (
    // Router envuelve TODO el contenido de la app.
    // Sin este componente, ninguna ruta funcionaría.
    <Router>

      {/* Contenedor general con un fondo gris claro y altura mínima de toda la pantalla */}
      <div className="min-h-screen bg-gray-50">

        {/*
          Barra de navegación superior.
          Se mantiene fija en la parte superior de todas las páginas.
          Contiene:
            - El título del sistema
            - Los botones para ir a Autores y Libros
        */}
        <nav className="bg-white shadow-md p-4 flex justify-between items-center">

          {/*
            Título del sistema.
            No es interactivo, solo informativo.
          */}
          <h1 className="text-xl font-bold text-indigo-600">
            Sistema de Gestión
          </h1>

          {/*
            Contenedor de los enlaces del menú.
            Son enlaces internos manejados por React Router.
          */}
          <div>

            {/*
              Link: funciona como una etiqueta <a>, pero sin recargar la página.
              - to="/autores" indica la URL interna
              - className aplica estilos con Tailwind
            */}
            <Link 
              to="/autores" 
              className="text-gray-600 hover:text-indigo-600 mr-4"
            >
              Gestión de Autores
            </Link>

            {/*
              Segundo enlace: dirige a la página de gestión de libros.
            */}
            <Link 
              to="/libros" 
              className="text-gray-600 hover:text-indigo-600"
            >
              Gestión de Libros
            </Link>
          </div>
        </nav>
        
        {/*
          Contenedor principal donde se renderiza el contenido
          que corresponde a la ruta actual.
        */}
        <main className="p-8">

          {/*
            Routes: envuelve todas las definiciones de rutas.
            Cada Route define:
              - path: la URL
              - element: el componente que aparece al visitar esa URL
          */}
          <Routes>

            {/*
              Ruta para manejar autores.
              Cuando la URL sea "/autores", se renderiza <AutoresPage />
            */}
            <Route 
              path="/autores" 
              element={<AutoresPage />} 
            />

            {/*
              Ruta para manejar libros.
              Cuando la URL sea "/libros", se renderiza <LibrosPage />
            */}
            <Route 
              path="/libros" 
              element={<LibrosPage />} 
            />

            {/*
              Ruta raíz: cuando el usuario entra a "/".
              Muestra un mensaje simple invitando a elegir una opción.
              Sirve como pantalla inicial.
            */}
            <Route 
              path="/" 
              element={
                <p className="text-center text-gray-500">
                  Selecciona una opción en el menú superior.
                </p>
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
