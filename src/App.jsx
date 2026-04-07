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

const AppContent = ({ userRole, setUserRole }) => {
  return (
    <>
      <Navbar userRole={userRole} setUserRole={setUserRole} />
      <Routes>
      <Route path="/" element={<Login setUserRole={setUserRole} />} />
      <Route path="/login" element={<Login setUserRole={setUserRole} />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin" element={<AdminDashboard userRole={userRole} />} />
      <Route path="/analyst" element={<AnalystDashboard userRole={userRole} />} />
      <Route path="/advisor" element={<AdvisorDashboard userRole={userRole} />} />
      <Route path="/investor" element={<InvestorDashboard userRole={userRole} />} />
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
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
  },
  components: {
    Card: {
      borderRadiusLG: 12,
      boxShadow: "0 4px 20px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.04)",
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
  const [userRole, setUserRole] = useState(null);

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