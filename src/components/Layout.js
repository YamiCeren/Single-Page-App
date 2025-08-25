// src/components/Layout.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white">
      <nav className="flex justify-between items-center p-4 bg-gray-800">
        <h1 className="text-xl font-bold">🎵 Kodigo Music</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:underline">Inicio</Link>
          <Link to="/search" className="hover:underline">Buscar</Link>
        </div>
      </nav>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
