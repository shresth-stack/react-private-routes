import React from 'react'


import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const { user, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {

    logout();

    navigate("/login");
  };

  return (

    <nav className="bg-blue-600 text-white p-4">

      <div className="flex gap-6 items-center">

        <Link to="/">Home</Link>

        {!user ? (

          <Link to="/login">Login</Link>

        ) : (

          <>
            <Link to="/dashboard">Dashboard</Link>

            <Link to="/dashboard/profile">Profile</Link>

            <Link to="/dashboard/settings">Settings</Link>

            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          </>

        )}

      </div>

    </nav>

  );
}

export default Navbar;