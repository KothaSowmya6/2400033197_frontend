import React, { useState } from "react";
import { Row, Col, Card, Table, Typography, Modal, Form, Input, InputNumber, Select, Button, message } from "antd";
import DashboardLayout from "./components/DashboardLayout";
import { SAMPLE_FUNDS } from "./data/fundsData";

const { Text } = Typography;
const { Option } = Select;

const RISK_OPTIONS = ["Low", "Medium", "High"];

const getStoredUsers = () => {
  try {
    const usersJson = localStorage.getItem("users");
    if (usersJson) {
      const list = JSON.parse(usersJson);
      return Array.isArray(list) ? list : [];
    }
    const single = localStorage.getItem("user");
    if (single) {
      const u = JSON.parse(single);
      return [u.id ? u : { ...u, id: "1" }];
    }
  } catch (_) {}
  return [];
};

const AdminDashboard = ({ userRole }) => {
  const [funds, setFunds] = useState([...SAMPLE_FUNDS]);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [usersModalOpen, setUsersModalOpen] = useState(false);
  const [selectedFund, setSelectedFund] = useState(null);
  const [addForm] = Form.useForm();
  const [updateForm] = Form.useForm();
  const [usersList, setUsersList] = useState([]);

  const getNextId = () => {
    const nums = funds.map((f) => parseInt(f.id.replace("F", ""), 10)).filter(Boolean);
    const next = nums.length ? Math.max(...nums) + 1 : funds.length + 1;
    return "F" + String(next).padStart(3, "0");
  };

  const handleAdd = () => {
    addForm.resetFields();
    setAddModalOpen(true);
  };

  const handleAddSubmit = (values) => {
    const newFund = {
      id: getNextId(),
      name: values.name,
      type: values.type,
      nav: Number(values.nav),
      aum: Number(values.aum) * 1e7,
      return1y: Number(values.return1y),
      risk: values.risk,
    };
    setFunds((prev) => [newFund, ...prev]);
    message.success("Fund added successfully.");
    setAddModalOpen(false);
    addForm.resetFields();
  };

  const handleUpdate = () => {
    setSelectedFund(null);
    updateForm.resetFields();
    setUpdateModalOpen(true);
  };

  const handleUpdateSelectFund = (fundId) => {
    const fund = funds.find((f) => f.id === fundId);
    setSelectedFund(fund || null);
    if (fund) {
      updateForm.setFieldsValue({
        name: fund.name,
        type: fund.type,
        nav: fund.nav,
        aum: fund.aum / 1e7,
        return1y: fund.return1y,
        risk: fund.risk,
      });
    }
  };

  const handleUpdateSubmit = (values) => {
    if (!selectedFund) return;
    setFunds((prev) =>
      prev.map((f) =>
        f.id === selectedFund.id
          ? {
              ...f,
              name: values.name,
              type: values.type,
              nav: Number(values.nav),
              aum: Number(values.aum) * 1e7,
              return1y: Number(values.return1y),
              risk: values.risk,
            }
          : f
      )
    );
    message.success("Fund updated successfully.");
    setUpdateModalOpen(false);
    setSelectedFund(null);
    updateForm.resetFields();
  };

  const handleDelete = () => {
    setSelectedFund(null);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    setFunds((prev) => prev.filter((f) => f.id !== selectedFund.id));
    message.success("Fund deleted successfully.");
    setDeleteModalOpen(false);
    setSelectedFund(null);
  };

  const handleViewAllUsers = () => {
    setUsersList(getStoredUsers());
    setUsersModalOpen(true);
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id", width: 80 },
    { title: "Fund Name", dataIndex: "name", key: "name", minWidth: 140, ellipsis: true, render: (name, r) => <><Text strong>{name}</Text><br /><Text type="secondary">{r.type}</Text></> },
    { title: "NAV (₹)", dataIndex: "nav", key: "nav", width: 90, render: (v) => v?.toFixed(2) },
    { title: "AUM (Cr)", dataIndex: "aum", key: "aum", width: 100, render: (v) => v ? (v / 1e7).toFixed(2) : "-" },
    { title: "1Y Return %", dataIndex: "return1y", key: "return1y", width: 100 },
    { title: "Risk", dataIndex: "risk", key: "risk", width: 90 },
  ];

  const fundFormFields = (
    <>
      <Form.Item name="name" label="Fund Name" rules={[{ required: true, message: "Required" }]}>
        <Input placeholder="e.g. Bluechip Large Cap" />
      </Form.Item>
      <Form.Item name="type" label="Type" rules={[{ required: true, message: "Required" }]}>
        <Input placeholder="e.g. Equity - Large Cap" />
      </Form.Item>
      <Form.Item name="nav" label="NAV (₹)" rules={[{ required: true, message: "Required" }]}>
        <InputNumber min={0} step={0.01} style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item name="aum" label="AUM (Crores)" rules={[{ required: true, message: "Required" }]}>
        <InputNumber min={0} step={1} style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item name="return1y" label="1Y Return %" rules={[{ required: true, message: "Required" }]}>
        <InputNumber step={0.1} style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item name="risk" label="Risk" rules={[{ required: true }]}>
        <Select placeholder="Select risk">
          {RISK_OPTIONS.map((r) => (
            <Option key={r} value={r}>{r}</Option>
          ))}
        </Select>
      </Form.Item>
    </>
  );

  return (
    <DashboardLayout userRole={userRole} title="Admin Dashboard" subtitle="Manage funds, users, and approvals">
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card className="fintech-card admin-action-card" hoverable style={{ textAlign: "center", cursor: "pointer" }} onClick={handleAdd}>
            <Text strong>Add New Fund</Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card className="fintech-card admin-action-card" hoverable style={{ textAlign: "center", cursor: "pointer" }} onClick={handleUpdate}>
            <Text strong>Update Fund</Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card className="fintech-card admin-action-card" hoverable style={{ textAlign: "center", cursor: "pointer" }} onClick={handleDelete}>
            <Text strong>Delete Fund</Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card className="fintech-card admin-action-card" hoverable style={{ textAlign: "center", cursor: "pointer" }} onClick={handleViewAllUsers}>
            <Text strong>View All Users</Text>
          </Card>
        </Col>
      </Row>

      <Card className="fintech-card funds-table-card" title="Funds Table" style={{ marginTop: 32 }}>
        <div className="admin-table-wrapper">
          <Table
            dataSource={funds}
            rowKey="id"
            columns={columns}
            pagination={{ pageSize: 10, responsive: true, showSizeChanger: false }}
            scroll={{ x: "max-content" }}
          />
        </div>
      </Card>

      {/* Add Fund Modal */}
      <Modal
        title="Add New Fund"
        open={addModalOpen}
        onCancel={() => setAddModalOpen(false)}
        footer={null}
        destroyOnClose
        width={480}
      >
        <Form form={addForm} layout="vertical" onFinish={handleAddSubmit} initialValues={{ risk: "Medium" }}>
          {fundFormFields}
          <Form.Item style={{ marginBottom: 0, marginTop: 16 }}>
            <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>Add Fund</Button>
            <Button onClick={() => setAddModalOpen(false)}>Cancel</Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* Update Fund Modal */}
      <Modal
        title="Update Fund"
        open={updateModalOpen}
        onCancel={() => { setUpdateModalOpen(false); setSelectedFund(null); }}
        footer={null}
        destroyOnClose
        width={480}
      >
        <Form.Item label="Select Fund">
          <Select
            placeholder="Choose a fund to update"
            value={selectedFund?.id}
            onChange={handleUpdateSelectFund}
            style={{ width: "100%" }}
          >
            {funds.map((f) => (
              <Option key={f.id} value={f.id}>{f.name} ({f.id})</Option>
            ))}
          </Select>
        </Form.Item>
        {selectedFund && (
          <Form form={updateForm} layout="vertical" onFinish={handleUpdateSubmit}>
            {fundFormFields}
            <Form.Item style={{ marginBottom: 0, marginTop: 16 }}>
              <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>Update</Button>
              <Button onClick={() => setUpdateModalOpen(false)}>Cancel</Button>
            </Form.Item>
          </Form>
        )}
      </Modal>

      {/* Delete Fund Modal */}
      <Modal
        title="Delete Fund"
        open={deleteModalOpen}
        onCancel={() => { setDeleteModalOpen(false); setSelectedFund(null); }}
        onOk={handleDeleteConfirm}
        okText="Delete"
        okButtonProps={{ danger: true, disabled: !selectedFund }}
        cancelText="Cancel"
      >
        <Form.Item label="Select Fund to delete">
          <Select
            placeholder="Choose a fund"
            value={selectedFund?.id}
            onChange={(id) => setSelectedFund(funds.find((f) => f.id === id))}
            style={{ width: "100%" }}
          >
            {funds.map((f) => (
              <Option key={f.id} value={f.id}>{f.name} ({f.id})</Option>
            ))}
          </Select>
        </Form.Item>
        {selectedFund && (
          <Text type="secondary">You are about to delete: {selectedFund.name}. This cannot be undone.</Text>
        )}
      </Modal>

      {/* View All Users Modal */}
      <Modal
        title="All Users"
        open={usersModalOpen}
        onCancel={() => setUsersModalOpen(false)}
        footer={<Button type="primary" onClick={() => setUsersModalOpen(false)}>Close</Button>}
        width={560}
      >
        <div className="admin-table-wrapper">
          <Table
            dataSource={usersList}
            rowKey={(r) => r.id || r.username + r.role}
            columns={[
              { title: "Username", dataIndex: "username", key: "username" },
              { title: "Role", dataIndex: "role", key: "role", render: (v) => v ? String(v).charAt(0).toUpperCase() + String(v).slice(1) : "-" },
            ]}
            pagination={usersList.length > 10 ? { pageSize: 10 } : false}
            scroll={{ x: "max-content" }}
            locale={{ emptyText: "No users found. Users appear here after signing up." }}
          />
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default AdminDashboard;