import React from 'react';
import { APP_NAME } from '../constants';

interface HeaderProps {
  isAdmin: boolean;
  onOpenSettings: () => void;
  onReport: () => void;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  isAdmin, 
  onOpenSettings, 
  onReport, 
  onLoginClick,
  onLogoutClick
}) => {
  return (
    <header className="bg-school-red text-white shadow-md sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Logo Container */}
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-school-yellow overflow-hidden shadow-md p-1 flex-shrink-0">
             <img 
               src="logo.png" 
               alt="SSAD Logo" 
               className="w-full h-full object-contain"
               onError={(e) => {
                 // Fallback visual if image is missing
                 e.currentTarget.style.display = 'none';
                 const parent = e.currentTarget.parentElement;
                 if (parent) {
                   parent.innerText = 'S';
                   parent.className = "w-12 h-12 bg-school-yellow rounded-full flex items-center justify-center text-school-red font-bold text-2xl border-2 border-white shadow-md";
                 }
               }}
             />
          </div>
          
          <div className="flex flex-col justify-center">
            <h1 className="font-bold text-lg leading-tight tracking-tight">{APP_NAME}</h1>
            <p className="text-[10px] sm:text-xs text-red-100 font-light tracking-wide uppercase">The Spanish School of Abu Dhabi</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {isAdmin ? (
            <>
              <div className="hidden sm:flex items-center bg-red-800/30 px-2 py-1 rounded text-xs mr-2 text-red-100 border border-red-800">
                 <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                 Admin
              </div>
              <button 
                onClick={onOpenSettings}
                className="p-2 hover:bg-red-700 rounded-full transition-colors text-sm flex items-center gap-1"
                title="Gestionar Materiales"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
              </button>
              <button 
                onClick={onLogoutClick}
                className="p-2 hover:bg-red-700 rounded-full transition-colors text-sm"
                title="Salir de Admin"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                  </svg>
              </button>
            </>
          ) : (
             <button 
                onClick={onLoginClick}
                className="p-2 text-red-200 hover:text-white hover:bg-red-700 rounded-full transition-colors opacity-60 hover:opacity-100"
                title="Acceso Profesor"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
              </button>
          )}

          <div className="h-6 w-px bg-red-400/50 mx-2"></div>

          <button 
            onClick={onReport}
            className="bg-school-yellow text-school-red hover:bg-yellow-400 px-3 py-1.5 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
            </svg>
            <span className="hidden sm:inline">Avisar al Profesor</span>
            <span className="sm:hidden">Avisar</span>
          </button>
        </div>
      </div>
    </header>
  );
};