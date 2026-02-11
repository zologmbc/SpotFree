
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="bg-blue-600 p-2 rounded-lg mr-3">
              <i className="fas fa-car-side text-white text-xl"></i>
            </div>
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              NANOSKIN <span className="text-blue-600">SPOT FREE</span>
            </span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#instrucciones" className="text-gray-500 hover:text-blue-600 font-medium">Instrucciones</a>
            <a href="#seguridad" className="text-gray-500 hover:text-blue-600 font-medium">Seguridad</a>
            <a href="#resultados" className="text-gray-500 hover:text-blue-600 font-medium">Resultados</a>
          </nav>
          <div className="md:hidden">
             <i className="fas fa-bars text-gray-500 text-xl"></i>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
