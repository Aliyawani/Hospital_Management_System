// src/components/Sidebar.jsx
import React, { useState } from "react";
import {
  LayoutDashboard,
  UserPlus,
  Settings,
  LogOut,
  Menu,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { auth } from "../services/api";

const Sidebar = ({ user, setUser, darkMode, toggleDarkMode }) => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    try {
      await auth.logout();
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Add Patient", icon: UserPlus, path: "/add-patient" },
    { name: "System Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <div
      className={`d-flex flex-column shadow-sm position-fixed top-0 start-0 ${
        darkMode
          ? "bg-dark text-light border-end border-secondary"
          : "bg-white text-dark border-end"
      }`}
      style={{
        width: collapsed ? "80px" : "260px",
        height: "100vh",
        transition: "width 0.3s ease",
        zIndex: 1040,
      }}
    >
      {/* Header */}
      <div
        className={`d-flex align-items-center justify-content-between p-3 border-bottom ${
          darkMode ? "border-secondary" : "border-light"
        }`}
      >
        {!collapsed ? (
          <h5 className="mb-0 fw-bold text-primary">Care Tech</h5>
        ) : (
          <span className="text-primary">
            <Menu size={22} />
          </span>
        )}
        <button
          className={`btn btn-sm ms-auto ${
            darkMode ? "btn-outline-light" : "btn-light"
          }`}
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* User Role */}
      {!collapsed && (
        <div
          className={`px-3 pt-2 pb-1 small fw-semibold ${
            darkMode ? "text-light" : "text-muted"
          }`}
        >
          {user?.role?.toUpperCase() || "USER"}
        </div>
      )}

      {/* Navigation */}
      <nav className="nav flex-column mt-2 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`nav-link d-flex align-items-center gap-2 rounded px-3 py-2 mb-1 position-relative ${
                isActive
                  ? "bg-primary text-white shadow-sm"
                  : darkMode
                  ? "text-light"
                  : "text-dark"
              }`}
              style={{
                fontWeight: isActive ? 600 : 500,
                textDecoration: "none",
                transition: "background-color 0.2s ease",
              }}
              data-bs-toggle={collapsed ? "tooltip" : ""}
              data-bs-placement="right"
              title={collapsed ? item.name : ""}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.classList.add("bg-light", "text-dark");
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.classList.remove("bg-light", "text-dark");
              }}
            >
              <item.icon size={20} />
              {!collapsed && <span>{item.name}</span>}
              {isActive && (
                <span
                  className="position-absolute start-0 top-0 bottom-0 bg-primary"
                  style={{
                    width: "4px",
                    borderTopLeftRadius: "4px",
                    borderBottomLeftRadius: "4px",
                  }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Dark Mode Toggle */}
      {!collapsed && (
        <div className="px-3 mt-4">
          <button
            className={`btn w-100 d-flex align-items-center justify-content-between ${
              darkMode ? "btn-outline-light" : "btn-outline-dark"
            }`}
            onClick={toggleDarkMode}
          >
            {darkMode ? (
              <>
                <Sun size={18} /> Light Mode
              </>
            ) : (
              <>
                <Moon size={18} /> Dark Mode
              </>
            )}
          </button>
        </div>
      )}

      {/* Footer - Logout */}
      <div
        className={`mt-auto p-3 border-top ${
          darkMode ? "border-secondary" : "border-light"
        }`}
      >
        <button
          onClick={handleLogout}
          className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center"
        >
          <LogOut size={18} className="me-2" />
          {!collapsed && "Logout"}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
