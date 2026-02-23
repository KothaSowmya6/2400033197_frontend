import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, Form, Input, Select, Button, Typography, message } from "antd";
import { backgroundImages } from "./config/backgrounds";

const { Title, Text } = Typography;
const { Option } = Select;

const Login = ({ setUserRole }) => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleLogin = (values) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      message.error("No user found. Please sign up first.");
      return;
    }
    if (
      storedUser.username !== values.username ||
      storedUser.password !== values.password ||
      storedUser.role !== values.role
    ) {
      message.error("Invalid credentials.");
      return;
    }
    setUserRole(values.role);
    navigate(`/${values.role}`);
  };

  return (
    <div
      className="fintech-auth-bg"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
        backgroundImage: `url(${backgroundImages.auth})`,
      }}
    >
      <Card
        className="fintech-auth-card"
        style={{ width: "100%", maxWidth: 420 }}
        bodyStyle={{ padding: 40 }}
      >
        <Title level={3} style={{ textAlign: "center", marginBottom: 8, fontWeight: 600 }}>
          Mutual Fund
        </Title>
        <Text type="secondary" style={{ display: "block", textAlign: "center", marginBottom: 28, fontSize: 14 }}>
          Sign in to your account
        </Text>

        <Form form={form} layout="vertical" onFinish={handleLogin} requiredMark={false}>
          <Form.Item
            name="username"
            label="Username"
            rules={[{ required: true, message: "Enter username" }]}
          >
            <Input placeholder="Username" size="large" />
          </Form.Item>
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Enter password" }]}
          >
            <Input.Password placeholder="Password" size="large" />
          </Form.Item>
          <Form.Item
            name="role"
            label="Role"
            rules={[{ required: true, message: "Select role" }]}
          >
            <Select placeholder="Select role" size="large">
              <Option value="admin">Admin</Option>
              <Option value="analyst">Analyst</Option>
              <Option value="advisor">Advisor</Option>
              <Option value="investor">Investor</Option>
            </Select>
          </Form.Item>
          <Form.Item style={{ marginBottom: 0, marginTop: 28 }}>
            <Button type="primary" htmlType="submit" block size="large" style={{ height: 44 }}>
              Sign in
            </Button>
          </Form.Item>
        </Form>

        <Text type="secondary" style={{ display: "block", textAlign: "center", marginTop: 20 }}>
          Don't have an account?{" "}
          <Button type="link" style={{ padding: 0 }} onClick={() => navigate("/signup")}>
            Sign up
          </Button>
        </Text>
      </Card>
    </div>
  );
};

export default Login;