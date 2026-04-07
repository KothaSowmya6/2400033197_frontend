import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Form, Input, Select, Button, Typography, message } from "antd";
import { backgroundImages } from "./config/backgrounds";
import { registerAPI } from "./config/api";

const { Title, Text } = Typography;
const { Option } = Select;

const Signup = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSignup = async (values) => {
    setSubmitting(true);
    try {
      await registerAPI({
        name: values.name,
        email: values.email,
        password: values.password,
        role: values.role,
      });
      message.success("Account created. Please sign in.");
      navigate("/login");
    } catch (err) {
      message.error(err.message || "Registration failed. Is the API running on port 8080?");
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
          Create your account
        </Text>

        <Form form={form} layout="vertical" onFinish={handleSignup} requiredMark={false}>
          <Form.Item name="name" label="Full name" rules={[{ required: true, message: "Enter your name" }]}>
            <Input placeholder="Your name" size="large" autoComplete="name" />
          </Form.Item>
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