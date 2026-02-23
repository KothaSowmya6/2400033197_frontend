import React, { useState, useContext } from "react";
import { Row, Col, Card, Table, Input, Button, Select, Typography, message } from "antd";
import { MessageContext } from "./context/MessageContext";
import DashboardLayout from "./components/DashboardLayout";
import { SAMPLE_FUNDS } from "./data/fundsData";

const { Text } = Typography;
const { Option } = Select;

const AdvisorDashboard = ({ userRole }) => {
  const { sendMessage } = useContext(MessageContext);
  const [funds] = useState(SAMPLE_FUNDS);
  const [compare, setCompare] = useState({ left: null, right: null });
  const [filterRisk, setFilterRisk] = useState("All");
  const [text, setText] = useState("");

  const filtered = funds.filter((f) => filterRisk === "All" || f.risk === filterRisk);

  const send = () => {
    if (!text.trim()) {
      message.warning("Enter a message.");
      return;
    }
    sendMessage("advisor", "investor", text);
    message.success("Message sent to investor.");
    setText("");
  };

  const recommend = (fund) => {
    message.info(`Recommend ${fund.name} for ${fund.risk} risk, ~${fund.return1y}% 1Y return.`);
  };

  const fundColumns = [
    { title: "Fund", dataIndex: "name", key: "name", render: (name, r) => <><Text strong>{name}</Text><br /><Text type="secondary">{r.type}</Text></> },
    { title: "NAV", dataIndex: "nav", key: "nav", width: 80, render: (v) => `₹${v?.toFixed(2)}` },
    { title: "1Y %", dataIndex: "return1y", key: "return1y", width: 80 },
    { title: "Risk", dataIndex: "risk", key: "risk", width: 90 },
    {
      title: "Actions",
      key: "actions",
      width: 220,
      render: (_, record) => (
        <>
          <Button size="small" onClick={() => setCompare((c) => ({ ...c, left: record }))}>L</Button>
          <Button size="small" style={{ marginLeft: 4 }} onClick={() => setCompare((c) => ({ ...c, right: record }))}>R</Button>
          <Button size="small" type="link" onClick={() => recommend(record)}>Recommend</Button>
        </>
      ),
    },
  ];

  return (
    <DashboardLayout userRole={userRole} title="Advisor Dashboard" subtitle="Compare funds and communicate with investors">
      <Card className="fintech-card" title="Send Message to Investor" style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", gap: 12 }}>
          <Input placeholder="Type message..." value={text} onChange={(e) => setText(e.target.value)} style={{ flex: 1 }} onPressEnter={send} />
          <Button type="primary" onClick={send}>Send</Button>
        </div>
      </Card>

      <Row gutter={[28, 28]}>
        <Col xs={24} lg={14}>
          <Card
            className="fintech-card"
            title="Funds"
            extra={
              <Select value={filterRisk} onChange={setFilterRisk} style={{ width: 120 }}>
                <Option value="All">All</Option>
                <Option value="Low">Low</Option>
                <Option value="Medium">Medium</Option>
                <Option value="High">High</Option>
              </Select>
            }
          >
            <Table dataSource={filtered} rowKey="id" columns={fundColumns} pagination={false} size="small" />
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card className="fintech-card" title="Comparison">
            <Row gutter={16}>
              <Col span={12}>
                <Text type="secondary">Left</Text>
                {compare.left ? (
                  <Card size="small" className="fintech-card" style={{ marginTop: 12 }}>
                    <Text strong>{compare.left.name}</Text><br />
                    <Text type="secondary">NAV ₹{compare.left.nav} · 1Y {compare.left.return1y}% · {compare.left.risk}</Text>
                  </Card>
                ) : (
                  <div style={{ marginTop: 8 }}><Text type="secondary">Select a fund</Text></div>
                )}
              </Col>
              <Col span={12}>
                <Text type="secondary">Right</Text>
                {compare.right ? (
                  <Card size="small" className="fintech-card" style={{ marginTop: 12 }}>
                    <Text strong>{compare.right.name}</Text><br />
                    <Text type="secondary">NAV ₹{compare.right.nav} · 1Y {compare.right.return1y}% · {compare.right.risk}</Text>
                  </Card>
                ) : (
                  <div style={{ marginTop: 8 }}><Text type="secondary">Select a fund</Text></div>
                )}
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </DashboardLayout>
  );
};

export default AdvisorDashboard;