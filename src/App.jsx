import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ConfigProvider } from "antd";

import "./App.css";
import { MessageProvider } from "./context/MessageContext";
import Navbar from "./components/Navbar";
import Login from "./Login";
import Signup from "./SignUp";
import AdminDashboard from "./AdminDashboard";
import AnalystDashboard from "./AnalystDashboard";
import AdvisorDashboard from "./AdvisorDashboard";
import InvestorDashboard from "./InvestorDashboard";
import { getToken } from "./config/api";

/**
 * PrivateRoute — redirects to /login when:
 *   • No JWT token in localStorage
 *   • No userRole in app state (session expired / page refresh before role restored)
 *   • requiredRole is set and does not match current userRole
 *
 * If the user IS logged in but tries the wrong dashboard
 * (e.g. INVESTOR hits /admin) they are redirected to their
 * own dashboard instead of seeing a misleading 403.
 */
const PrivateRoute = ({ children, requiredRole, userRole }) => {
  if (!getToken() || !userRole) {
    return <Navigate to="/login" replace />;
  }
  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to={`/${userRole}`} replace />;
  }
  return children;
};

const AppContent = ({ userRole, setUserRole }) => {
  return (
    <>
      <Navbar userRole={userRole} setUserRole={setUserRole} />
      <Routes>
        {/* Public routes */}
        <Route path="/"       element={<Login setUserRole={setUserRole} />} />
        <Route path="/login"  element={<Login setUserRole={setUserRole} />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected role-specific dashboards */}
        <Route
          path="/admin"
          element={
            <PrivateRoute requiredRole="admin" userRole={userRole}>
              <AdminDashboard userRole={userRole} />
            </PrivateRoute>
          }
        />
        <Route
          path="/analyst"
          element={
            <PrivateRoute requiredRole="analyst" userRole={userRole}>
              <AnalystDashboard userRole={userRole} />
            </PrivateRoute>
          }
        />
        <Route
          path="/advisor"
          element={
            <PrivateRoute requiredRole="advisor" userRole={userRole}>
              <AdvisorDashboard userRole={userRole} />
            </PrivateRoute>
          }
        />
        <Route
          path="/investor"
          element={
            <PrivateRoute requiredRole="investor" userRole={userRole}>
              <InvestorDashboard userRole={userRole} />
            </PrivateRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
};

const fintechTheme = {
  token: {
    colorPrimary: "#0369a1",
    colorPrimaryHover: "#0284c7",
    borderRadius: 8,
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
  },
  components: {
    Card: {
      borderRadiusLG: 12,
      boxShadow:
        "0 4px 20px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.04)",
      paddingLG: 24,
    },
    Button: {
      controlHeight: 40,
      borderRadius: 8,
      primaryShadow: "0 2px 8px rgba(3, 105, 161, 0.25)",
    },
    Input: {
      controlHeight: 44,
      borderRadius: 8,
      activeShadow: "0 0 0 2px rgba(3, 105, 161, 0.15)",
    },
    Select: {
      controlHeight: 44,
      borderRadius: 8,
    },
  },
};

const App = () => {
  /**
   * Initialise role from localStorage so a page-refresh restores
   * the session without forcing a re-login.
   * getToken() is also checked so a stale "user" entry without a
   * token does not count as authenticated.
   */
  const [userRole, setUserRole] = useState(() => {
    try {
      if (!getToken()) return null;          // no token → not logged in
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      return user.role || null;
    } catch {
      return null;
    }
  });

  return (
    <ConfigProvider theme={fintechTheme}>
      <div className="app-gradient-bg">
        <BrowserRouter>
          <MessageProvider>
            <AppContent userRole={userRole} setUserRole={setUserRole} />
          </MessageProvider>
        </BrowserRouter>
      </div>
    </ConfigProvider>
  );
};

export default App;