import React, { useState } from "react";
import { Row, Col, Card, Table, Input, Button, Typography, Alert } from "antd";
import DashboardLayout from "./components/DashboardLayout";
import { useFunds } from "./hooks/useFunds";

const { Text } = Typography;
const { TextArea } = Input;

const AnalystDashboard = ({ userRole }) => {
  const { funds, loading, error } = useFunds({ slice: 2 });
  const [notes, setNotes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [reportText, setReportText] = useState("");

  const riskRating = (fund) => {
    if (fund.return1y > 25) return "Aggressive";
    if (fund.return1y > 12) return "Growth";
    return "Conservative";
  };

  const saveReport = () => {
    if (!selected) return;
    setNotes((prev) => [
      { id: Date.now(), fundId: selected.id, fundName: selected.name, text: reportText, date: new Date().toISOString() },
      ...prev,
    ]);
    setReportText("");
  };

  const fundColumns = [
    { title: "Fund", dataIndex: "name", key: "name" },
    { title: "Type", dataIndex: "type", key: "type" },
    { title: "1Y %", dataIndex: "return1y", key: "return1y", width: 80 },
    {
      title: "",
      key: "select",
      width: 90,
      render: (_, record) => <Button size="small" type="primary" onClick={() => setSelected(record)}>Select</Button>,
    },
  ];

  const noteColumns = [
    { title: "Fund", dataIndex: "fundName", key: "fundName" },
    { title: "Note", dataIndex: "text", key: "text", ellipsis: true },
    { title: "Date", dataIndex: "date", key: "date", width: 120, render: (v) => v ? new Date(v).toLocaleString() : "-" },
  ];

  return (
    <DashboardLayout userRole={userRole} title="Analyst Dashboard" subtitle="Notes and risk labels">
      <Row gutter={[28, 28]}>
        <Col xs={24} lg={12}>
          <Card className="fintech-card" title="Fund Analysis">
            {error && (
              <Alert type="warning" showIcon message="Using sample data" description={error} style={{ marginBottom: 12 }} />
            )}
            <Table
              dataSource={funds}
              rowKey="id"
              columns={fundColumns}
              pagination={false}
              size="small"
              loading={loading}
            />
          </Card>

          <Card className="fintech-card" title="Quick Risk Labeller" style={{ marginTop: 28 }}>
            <Input value={selected?.name ?? ""} placeholder="Select fund" readOnly style={{ marginBottom: 8 }} />
            <Input value={selected ? riskRating(selected) : ""} placeholder="Risk label" readOnly style={{ marginBottom: 8 }} />
            <TextArea
              rows={3}
              placeholder="Write short analysis..."
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              style={{ marginBottom: 8 }}
            />
            <Button type="primary" onClick={saveReport} disabled={!selected}>
              Save Report
            </Button>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card className="fintech-card" title="Saved Notes">
            {notes.length === 0 ? (
              <Text type="secondary">No notes yet.</Text>
            ) : (
              <Table dataSource={notes} rowKey="id" columns={noteColumns} pagination={false} size="small" />
            )}
          </Card>
        </Col>
      </Row>
    </DashboardLayout>
  );
};

export default AnalystDashboard;