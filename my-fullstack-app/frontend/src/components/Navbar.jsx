import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    onLogout?.();
    navigate("/login");
  }

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">MyApp</Link>
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="text-sm">Dashboard</Link>

          {user ? (
            <div className="relative">
              <button onClick={() => setOpen(v => !v)} className="flex items-center gap-2 rounded-full px-2 py-1 hover:bg-gray-100">
                <div className="h-8 w-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold">
                  {user.name ? user.name.split(" ").map(n=>n[0]).slice(0,2).join("") : user.email[0].toUpperCase()}
                </div>
                <div className="hidden sm:block text-sm">{user.name || user.email}</div>
              </button>

              {open && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg p-2 z-10">
                  <button onClick={()=>navigate("/profile")} className="block w-full text-left px-2 py-1 rounded hover:bg-gray-50">Profile</button>
                  <button onClick={logout} className="block w-full text-left px-2 py-1 rounded hover:bg-gray-50">Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-x-2">
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
