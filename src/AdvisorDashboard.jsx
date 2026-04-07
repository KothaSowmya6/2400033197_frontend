import React, { useState, useContext } from "react";
import { Row, Col, Card, Table, Input, Button, Select, Typography, message, Progress, Alert } from "antd";
import { MessageContext } from "./context/MessageContext";
import DashboardLayout from "./components/DashboardLayout";
import { useFunds } from "./hooks/useFunds";

const { Text } = Typography;
const { Option } = Select;

const AdvisorDashboard = ({ userRole }) => {
  const { sendMessage } = useContext(MessageContext);
  const { funds, loading, error } = useFunds();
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
            {error && (
              <Alert type="warning" showIcon message="Using sample data" description={error} style={{ marginBottom: 12 }} />
            )}
            <Table dataSource={filtered} rowKey="id" columns={fundColumns} pagination={false} size="small" loading={loading} />
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card className="fintech-card" title="Comparison">
            <Row gutter={16}>
              <Col span={12}>
                <Text type="secondary">Left</Text>
                <Select
                  size="middle"
                  placeholder="Select fund"
                  style={{ width: "100%", marginTop: 8 }}
                  value={compare.left?.id}
                  onChange={(id) =>
                    setCompare((c) => ({
                      ...c,
                      left: funds.find((f) => f.id === id) || null,
                    }))
                  }
                >
                  {funds.map((f) => (
                    <Option key={f.id} value={f.id}>
                      {f.name}
                    </Option>
                  ))}
                </Select>
                {compare.left && (
                  <Card size="small" className="fintech-card" style={{ marginTop: 12 }}>
                    <Text strong>{compare.left.name}</Text>
                    <br />
                    <Text type="secondary">
                      NAV ₹{compare.left.nav.toFixed(2)} · 1Y {compare.left.return1y}% · {compare.left.risk}
                    </Text>
                  </Card>
                )}
              </Col>
              <Col span={12}>
                <Text type="secondary">Right</Text>
                <Select
                  size="middle"
                  placeholder="Select fund"
                  style={{ width: "100%", marginTop: 8 }}
                  value={compare.right?.id}
                  onChange={(id) =>
                    setCompare((c) => ({
                      ...c,
                      right: funds.find((f) => f.id === id) || null,
                    }))
                  }
                >
                  {funds.map((f) => (
                    <Option key={f.id} value={f.id}>
                      {f.name}
                    </Option>
                  ))}
                </Select>
                {compare.right && (
                  <Card size="small" className="fintech-card" style={{ marginTop: 12 }}>
                    <Text strong>{compare.right.name}</Text>
                    <br />
                    <Text type="secondary">
                      NAV ₹{compare.right.nav.toFixed(2)} · 1Y {compare.right.return1y}% · {compare.right.risk}
                    </Text>
                  </Card>
                )}
              </Col>
            </Row>
            {compare.left && compare.right && (
              <div style={{ marginTop: 24 }}>
                <Text strong style={{ marginBottom: 8, display: "block" }}>
                  Quick metrics
                </Text>
                <div style={{ marginBottom: 12 }}>
                  <Text type="secondary" style={{ display: "block", marginBottom: 4 }}>
                    NAV comparison
                  </Text>
                  {(() => {
                    const maxNav = Math.max(compare.left.nav, compare.right.nav);
                    const leftPct = (compare.left.nav / maxNav) * 100;
                    const rightPct = (compare.right.nav / maxNav) * 100;
                    return (
                      <>
                        <Text>{compare.left.name}</Text>
                        <Progress percent={Number(leftPct.toFixed(0))} showInfo={false} />
                        <Text>{compare.right.name}</Text>
                        <Progress percent={Number(rightPct.toFixed(0))} showInfo={false} />
                      </>
                    );
                  })()}
                </div>
                <div>
                  <Text type="secondary" style={{ display: "block", marginBottom: 4 }}>
                    1Y return %
                  </Text>
                  {(() => {
                    const maxRet = Math.max(compare.left.return1y, compare.right.return1y, 1);
                    const leftPct = (compare.left.return1y / maxRet) * 100;
                    const rightPct = (compare.right.return1y / maxRet) * 100;
                    return (
                      <>
                        <Text>{compare.left.name}</Text>
                        <Progress
                          percent={Number(leftPct.toFixed(0))}
                          status="active"
                          showInfo={false}
                        />
                        <Text>{compare.right.name}</Text>
                        <Progress
                          percent={Number(rightPct.toFixed(0))}
                          status="active"
                          showInfo={false}
                        />
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </DashboardLayout>
  );
};

export default AdvisorDashboard;