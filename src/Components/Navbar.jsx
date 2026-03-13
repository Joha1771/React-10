import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="bg-white shadow">
      <div className="container flex items-center justify-between px-4 py-3 mx-auto">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          Shop
        </Link>
        <div className="space-x-4">
          {!isAuthenticated ? (
            <Link
              to="/admin/login"
              className="text-gray-600 hover:text-indigo-600"
            >
              Admin Login
            </Link>
          ) : (
            <>
              <Link
                to="/admin/add"
                className="text-gray-600 hover:text-indigo-600"
              >
                Add Product
              </Link>
              <Link
                to="/admin/manage"
                className="text-gray-600 hover:text-indigo-600"
              >
                Manage Products
              </Link>
              <button
                onClick={logout}
                className="text-gray-600 hover:text-indigo-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
