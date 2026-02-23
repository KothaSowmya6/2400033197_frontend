import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, Form, Input, Select, Button, Typography, message } from "antd";
import { backgroundImages } from "./config/backgrounds";

const { Title, Text } = Typography;
const { Option } = Select;

const Signup = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleSignup = (values) => {
    const user = { ...values, id: String(Date.now()) };
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.length === 0) {
      const existingUser = localStorage.getItem("user");
      if (existingUser) {
        try {
          const u = JSON.parse(existingUser);
          users = [{ ...u, id: u.id || "1" }];
        } catch (_) {}
      }
    }
    if (!users.some((u) => u.username === user.username && u.role === user.role)) {
      users.push(user);
    }
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("user", JSON.stringify(user));
    message.success("Account created. Please sign in.");
    navigate("/login");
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
          Create your account
        </Text>

        <Form form={form} layout="vertical" onFinish={handleSignup} requiredMark={false}>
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
              Sign up
            </Button>
          </Form.Item>
        </Form>

        <Text type="secondary" style={{ display: "block", textAlign: "center", marginTop: 20 }}>
          Already have an account?{" "}
          <Button type="link" style={{ padding: 0 }} onClick={() => navigate("/login")}>
            Sign in
          </Button>
        </Text>
      </Card>
    </div>
  );
};

export default Signup;