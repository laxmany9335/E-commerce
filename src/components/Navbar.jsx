import { FaShoppingCart, FaUser } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../services/operations/authAPI";
import { useState } from "react";

const Navbar = () => {
  const { cart } = useSelector((state) => state);
  const { token, user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showUserMenu, setShowUserMenu] = useState(false);


  
  const handleLogout = () => {
   dispatch(logout(navigate));
    setShowUserMenu(false);
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  const closeUserMenu = () => {
    setShowUserMenu(false);
  };

  return (
    <div className="bg-slate-900 shadow-md sticky top-0 z-50">
      <nav className="flex justify-between items-center h-20 max-w-6xl mx-auto px-4">
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <div className="ml-1">
            <img 
              src="/logo.png" 
              className="h-14 w-auto" 
              alt="logo"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
          </div>
        </NavLink>

        {/* Navigation Links */}
        <div className="flex items-center font-medium text-slate-100 mr-1 space-x-6">

             {token && (
            <NavLink
              to="/add-product"
              className={({ isActive }) =>
                `hover:text-green-400 transition-colors duration-200 ${
                  isActive ? 'text-green-400' : ''
                }`
              }
            >
              <p>Add Product</p>
            </NavLink>
          )}
          
        { token &&  <NavLink 
            to="/"
            className={({ isActive }) =>
              `hover:text-green-400 transition-colors duration-200 ${
                isActive ? 'text-green-400' : ''
              }`
            }
          >
            <p>Home</p>
          </NavLink>}

          

          {/* Cart */}
          { token &&  <NavLink 
            to="/cart"
            className={({ isActive }) =>
              `hover:text-green-400 transition-colors duration-200 ${
                isActive ? 'text-green-400' : ''
              }`
            }
          >
            <div className="relative">
              <FaShoppingCart className="text-2xl" />
              {cart.length > 0 && (
                <span
                  className="absolute -top-1 -right-2 bg-green-600 text-xs w-5 h-5 flex 
                    justify-center items-center animate-bounce rounded-full text-white font-semibold"
                >
                  {cart.length}
                </span>
              )}
            </div>
          </NavLink>}

          

          {/* Authentication Section */}
          {token ? (
            <div className="relative">
              {/* User Profile Button */}
              <button
                onClick={toggleUserMenu}
                className="flex items-center space-x-2 hover:text-green-400 transition-colors duration-200 focus:outline-none"
              >
                {user?.image ? (
                  <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="w-8 h-8 rounded-full object-cover border-2 border-green-400"
                  />
                ) : (
                  <FaUser className="text-xl" />
                )}
                {user && (
                  <span className="hidden sm:block text-sm">
                    {user.firstName}
                  </span>
                )}
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <>
                  {/* Backdrop */}
                  <div
                    className="fixed inset-0 z-10"
                    onClick={closeUserMenu}
                  ></div>
                  
                  {/* Dropdown */}
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
                    <div className="px-4 py-2 text-sm text-gray-700 border-b">
                      <p className="font-semibold">
                        {user?.firstName} {user?.lastName}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user?.email}
                      </p>
                    </div>
                    
                    <NavLink
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={closeUserMenu}
                    >
                      Profile
                    </NavLink>
                    
                    <NavLink
                      to="/orders"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={closeUserMenu}
                    >
                      My Orders
                    </NavLink>
                    
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <NavLink
                to="/login"
                className="text-green-400 hover:text-green-300 transition-colors duration-200 font-medium"
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors duration-200 font-medium"
              >
                Register
              </NavLink>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;