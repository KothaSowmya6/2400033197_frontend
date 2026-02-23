import React from "react";
import { Typography } from "antd";

const { Title, Text } = Typography;

const DashboardLayout = ({ userRole, title, subtitle, children }) => {
  return (
    <div className="app-dashboard-layout">
      <main className="app-dashboard-content">
        <div className="app-dashboard-inner">
          <Title level={3} className="app-dashboard-title">
            {title}
          </Title>
          {subtitle && (
            <Text type="secondary" className="app-dashboard-subtitle">
              {subtitle}
            </Text>
          )}
          <div className="app-dashboard-children">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
