import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { cartCount } = useCart();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <h1 className="text-xl font-bold text-gray-800">ElStore</h1>
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link to="/" className="text-gray-500 hover:text-gray-900 transition-colors duration-200">
              Home
            </Link>
            <Link to="/products" className="text-gray-500 hover:text-gray-900 transition-colors duration-200">
              Products
            </Link>
            <Link to="/cart" className="relative text-gray-500 hover:text-gray-900 transition-colors duration-200">
              Cart
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            </Link>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              className="text-gray-500 hover:text-gray-900 transition-colors duration-200"
            >
              Menu
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;