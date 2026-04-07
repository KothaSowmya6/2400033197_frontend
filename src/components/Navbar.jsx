import React, { useState } from "react";
import { Layout, Menu, Drawer, Button } from "antd";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { DashboardOutlined, LogoutOutlined, MenuOutlined, LoginOutlined, UserAddOutlined } from "@ant-design/icons";
import { clearAuth } from "../config/api";

const { Header } = Layout;

const Navbar = ({ userRole, setUserRole }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    clearAuth();
    setUserRole?.(null);
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const dashboardPath = userRole ? `/${userRole}` : "/";
  const isLoggedIn = !!userRole;

  const menuItems = isLoggedIn
    ? [
        {
          key: "dashboard",
          icon: <DashboardOutlined />,
          label: <Link to={dashboardPath}>Dashboard</Link>,
        },
        {
          key: "logout",
          icon: <LogoutOutlined />,
          label: "Logout",
          onClick: handleLogout,
        },
      ]
    : [
        {
          key: "login",
          icon: <LoginOutlined />,
          label: <Link to="/login">Login</Link>,
        },
        {
          key: "signup",
          icon: <UserAddOutlined />,
          label: <Link to="/signup">Sign up</Link>,
        },
      ];

  const selectedKey = location.pathname === "/login" ? "login" : location.pathname === "/signup" ? "signup" : location.pathname === dashboardPath ? "dashboard" : "dashboard";

  const navContent = (
    <div className="app-nav-menu-wrap">
      <Menu
        mode="horizontal"
        selectedKeys={[selectedKey]}
        items={menuItems}
        style={{
          flex: 1,
          minWidth: 0,
          background: "transparent",
          border: "none",
          color: "rgba(255, 255, 255, 0.85)",
          fontWeight: 500,
        }}
        className="app-nav-menu"
      />
    </div>
  );

  return (
    <>
      <Header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          width: "100%",
          minHeight: 56,
          display: "flex",
          alignItems: "center",
          padding: "0 32px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
        }}
        className="app-navbar-header"
      >
        <Link
          to={dashboardPath}
          style={{
            display: "flex",
            alignItems: "center",
            marginRight: 32,
            color: "#fff",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
          className="app-navbar-logo"
        >
          MutualFund IQ
        </Link>

        <div className="app-nav-desktop" style={{ display: "flex", flex: 1 }}>
          {navContent}
        </div>

        <div className="app-nav-mobile" style={{ display: "none" }}>
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setMobileMenuOpen(true)}
            style={{ color: "#fff", fontSize: 20 }}
            aria-label="Open menu"
          />
        </div>
      </Header>

      <Drawer
        title="MutualFund IQ"
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        styles={{
          body: { padding: 0 },
          header: {
            background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
            color: "#fff",
            borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
          },
        }}
      >
        <Menu
          mode="vertical"
          selectedKeys={[selectedKey]}
          items={menuItems}
          style={{ border: "none", padding: "8px 0" }}
          onClick={() => setMobileMenuOpen(false)}
        />
      </Drawer>

      <style>{`
        .app-navbar-header {
          width: 100% !important;
        }
        .app-navbar-header .app-navbar-logo:hover {
          color: rgba(255, 255, 255, 0.9);
        }
        .app-nav-menu-wrap {
          display: flex;
          flex: 1;
          width: 100%;
          min-width: 0;
        }
        .app-nav-menu.ant-menu-horizontal {
          width: 100%;
          flex: 1;
        }
        .app-nav-menu.ant-menu-horizontal > .ant-menu-item,
        .app-nav-menu.ant-menu-horizontal > .ant-menu-submenu {
          color: rgba(255, 255, 255, 0.75);
          margin: 0 4px;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        .app-nav-menu.ant-menu-horizontal > .ant-menu-item:hover,
        .app-nav-menu.ant-menu-horizontal > .ant-menu-submenu:hover {
          color: #fff;
          background: rgba(255, 255, 255, 0.08) !important;
        }
        .app-nav-menu.ant-menu-horizontal > .ant-menu-item-selected {
          color: #fff;
          background: rgba(255, 255, 255, 0.12) !important;
        }
        .app-nav-menu.ant-menu-horizontal .ant-menu-item a {
          color: inherit;
        }
        .app-nav-menu.ant-menu-horizontal .ant-menu-item-selected a {
          color: #fff;
        }
        .app-nav-menu.ant-menu-horizontal > .ant-menu-item:last-child {
          margin-left: auto;
        }
        @media (max-width: 768px) {
          .app-navbar-header { padding: 0 16px !important; min-height: 52px; }
          .app-nav-desktop { display: none !important; }
          .app-nav-mobile { display: flex !important; align-items: center; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
