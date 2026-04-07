import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Form, Input, Select, Button, Typography, message } from "antd";
import { backgroundImages } from "./config/backgrounds";
import { loginAPI, parseLoginResponse, setSession, normalizeRole } from "./config/api";

const { Title, Text } = Typography;
const { Option } = Select;

const Login = ({ setUserRole }) => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (values) => {
    setSubmitting(true);
    try {
      const raw = await loginAPI(values.email, values.password);
      const session = parseLoginResponse(raw);
      if (!session.token) {
        message.error("Login did not return a token. Check your backend response.");
        return;
      }
      const selected = normalizeRole(values.role);
      const serverRole = session.role;
      if (serverRole && selected && serverRole !== selected) {
        message.error("Selected role does not match this account.");
        return;
      }
      const role = serverRole || selected;
      if (!role) {
        message.error("Could not determine user role. Your backend should return a role field.");
        return;
      }
      setSession({
        token: session.token,
        username: session.username || values.email,
        role,
        userId: session.userId,  
      });
      setUserRole(role);
      navigate(`/${role}`);
    } catch (err) {
      message.error(err.message || "Login failed. Is the API running on port 8080?");
    } finally {
      setSubmitting(false);
    }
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
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Enter email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input placeholder="you@example.com" size="large" autoComplete="email" />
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
            <Button type="primary" htmlType="submit" block size="large" style={{ height: 44 }} loading={submitting}>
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