// Nav.jsx define la barra de navegación visible en las páginas autenticadas.
import { Link } from 'react-router' // Link permite navegación interna sin recargar la página.


const handleLogout = () => {
  // Borra todos los datos de sesión del almacenamiento local y de sesión.
  localStorage.removeItem('fakestore_token')
  localStorage.removeItem('fakestore_user')
  localStorage.removeItem('fakestore_email')
  sessionStorage.removeItem('fakestore_token')
  sessionStorage.removeItem('fakestore_user')
  sessionStorage.removeItem('fakestore_email')
  navigate('/') // Redirige al login después de cerrar sesión.
}
const Nav = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-lg font-bold">La tiendita </div>

        {/* Se usa una lista horizontal para los enlaces de navegación. */}
        <ul className="flex space-x-4">
          <li>
            <Link to="/home" className="hover:text-gray-200">
              Home
            </Link>
          </li>
          <li>
            <Link to="/products" className="hover:text-gray-200">
              Products
            </Link>
          </li>
          <li>
          <Link to="/" className="hover:text-gray-200">
          <button onClick={handleLogout} className="px-6 py-3 text-white bg-olive-500 rounded-lg hover:bg-mist-600">
            Cerrar Sesión
          </button>
            </Link>
          
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Nav
