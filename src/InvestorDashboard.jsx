import React, { useState, useMemo, useContext } from "react";
import { Row, Col, Card, Table, Statistic, Typography, Input, Button, Space, message } from "antd";
import { MessageContext } from "./context/MessageContext";
import DashboardLayout from "./components/DashboardLayout";
import { SAMPLE_FUNDS } from "./data/fundsData";

const { Title, Text } = Typography;

const calcSIPFuture = (monthly, years, annualReturn) => {
  const r = annualReturn / 12 / 100;
  const n = years * 12;
  if (r === 0) return monthly * n;
  return monthly * ((Math.pow(1 + r, n) - 1) / r);
};

const InvestorDashboard = ({ userRole }) => {
  const { messages } = useContext(MessageContext);
  const [funds] = useState(SAMPLE_FUNDS.slice(0, 3));
  const [portfolio, setPortfolio] = useState([]);
  const [lumpSum, setLumpSum] = useState({});
  const [sipAmount, setSipAmount] = useState({});
  const [sipYears, setSipYears] = useState({});

  const inbox = messages.filter((m) => m.to === "investor");
  const portfolioValue = useMemo(() => portfolio.reduce((s, p) => s + p.amount, 0), [portfolio]);

  const onInvest = (fund, amount) => {
    if (!amount || amount <= 0) {
      message.warning("Enter a valid amount.");
      return;
    }
    setPortfolio((prev) => [
      { id: Date.now(), fundId: fund.id, fundName: fund.name, amount, date: new Date().toISOString() },
      ...prev,
    ]);
    setLumpSum((prev) => ({ ...prev, [fund.id]: "" }));
    message.success(`Invested ₹${amount.toLocaleString()} in ${fund.name}`);
  };

  const onCalcSIP = (fund) => {
    const monthly = parseFloat(sipAmount[fund.id]) || 0;
    const years = parseFloat(sipYears[fund.id]) || 5;
    const future = calcSIPFuture(monthly, years, fund.return1y);
    message.info(`Estimated value after ${years} years: ₹${Math.round(future).toLocaleString()}`);
  };

  const fundColumns = [
    { title: "Fund", dataIndex: "name", key: "name", render: (name, r) => <><Text strong>{name}</Text><br /><Text type="secondary">{r.type}</Text></> },
    { title: "NAV (₹)", dataIndex: "nav", key: "nav", width: 90, render: (v) => v?.toFixed(2) },
    { title: "1Y Return %", dataIndex: "return1y", key: "return1y", width: 100 },
    { title: "Risk", dataIndex: "risk", key: "risk", width: 90 },
  ];

  const portfolioColumns = [
    { title: "Fund", dataIndex: "fundName", key: "fundName" },
    { title: "Amount (₹)", dataIndex: "amount", key: "amount", render: (v) => v?.toLocaleString() },
    { title: "Date", dataIndex: "date", key: "date", render: (v) => v ? new Date(v).toLocaleDateString() : "-" },
  ];

  return (
    <DashboardLayout userRole={userRole} title="Investor Dashboard" subtitle="Track investments, messages & SIP">
      <Row gutter={[28, 28]}>
        <Col xs={24} sm={12} lg={8}>
          <Card className="fintech-stat-card">
            <Statistic title="Portfolio Value" value={portfolioValue} prefix="₹" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card className="fintech-stat-card">
            <Statistic title="Holdings" value={portfolio.length} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card className="fintech-stat-card">
            <Statistic title="Messages" value={inbox.length} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[28, 28]} style={{ marginTop: 32 }}>
        <Col xs={24} lg={12}>
          <Card className="fintech-card" title="Browse Funds" style={{ marginBottom: 28 }}>
            <Table
              dataSource={funds}
              rowKey="id"
              columns={fundColumns}
              pagination={false}
              size="small"
            />
          </Card>

          <Card className="fintech-card" title="Messages from Advisor">
            {inbox.length === 0 ? (
              <Text type="secondary">No messages yet.</Text>
            ) : (
              inbox.map((msg, i) => (
                <Card key={i} size="small" className="fintech-card" style={{ marginBottom: 12 }}>
                  <Text>{msg.text}</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 12 }}>{new Date(msg.time).toLocaleString()}</Text>
                </Card>
              ))
            )}
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card className="fintech-card" title="Invest / SIP">
            {funds.map((f) => (
              <Card key={f.id} size="small" className="fintech-card" style={{ marginBottom: 16 }}>
                <Text strong>{f.name}</Text>
                <Space direction="vertical" style={{ width: "100%", marginTop: 8 }}>
                  <Space wrap>
                    <Input
                      placeholder="Lump sum (₹)"
                      value={lumpSum[f.id] ?? ""}
                      onChange={(e) => setLumpSum((prev) => ({ ...prev, [f.id]: e.target.value }))}
                      style={{ width: 120 }}
                    />
                    <Button type="primary" onClick={() => onInvest(f, parseFloat(lumpSum[f.id]) || 0)}>Invest</Button>
                  </Space>
                  <Space wrap>
                    <Input
                      placeholder="Monthly SIP (₹)"
                      value={sipAmount[f.id] ?? ""}
                      onChange={(e) => setSipAmount((prev) => ({ ...prev, [f.id]: e.target.value }))}
                      style={{ width: 120 }}
                    />
                    <Input
                      placeholder="Years"
                      value={sipYears[f.id] ?? "5"}
                      onChange={(e) => setSipYears((prev) => ({ ...prev, [f.id]: e.target.value }))}
                      style={{ width: 70 }}
                    />
                    <Button onClick={() => onCalcSIP(f)}>Calc SIP</Button>
                  </Space>
                </Space>
              </Card>
            ))}
          </Card>

          <Card className="fintech-card" title="My Portfolio" style={{ marginTop: 28 }}>
            {portfolio.length === 0 ? (
              <Text type="secondary">No investments yet.</Text>
            ) : (
              <Table dataSource={portfolio} rowKey="id" columns={portfolioColumns} pagination={false} size="small" />
            )}
          </Card>
        </Col>
      </Row>
    </DashboardLayout>
  );
};

export default InvestorDashboard;