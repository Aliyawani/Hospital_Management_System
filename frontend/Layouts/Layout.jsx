import React from 'react';
import Sidebar from '../components/Sidebar';

const Layout = ({ user, setUser, children }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar user={user} setUser={setUser} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="h-16 bg-white shadow flex items-center justify-between px-6">
          <h1 className="text-lg font-semibold text-gray-800">
            Care Tech Health
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 text-sm">
              {user?.name || 'User'}
            </span>
            <img
              src={`https://ui-avatars.com/api/?name=${user?.name || 'U'}`}
              alt="User Avatar"
              className="h-8 w-8 rounded-full"
            />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
