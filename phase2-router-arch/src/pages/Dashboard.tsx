import { useLoaderData } from "react-router-dom";
import { Card, Statistic, Row, Col, Typography, Table } from "antd";

const { Title } = Typography;

export default function Dashboard() {
  // data comes from route loader
  const data = useLoaderData() as any;

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Role", dataIndex: "role", key: "role" },
    { title: "Status", dataIndex: "status", key: "status" },
  ];

  return (
    <div>
      <Title level={3}>Dashboard Overview</Title>
      <Row gutter={16}>
        <Col span={8}>
          <Card variant="borderless">
            <Statistic title="Active Users" value={data?.stats?.users} styles={{ content: { color: "#3f8600" } }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card variant="borderless">
            <Statistic title="Total Revenue" value={data?.stats?.revenue} prefix="$" />
          </Card>
        </Col>
        <Col span={8}>
          <Card variant="borderless">
            <Statistic title="Pending Issues" value={data?.stats?.issues} styles={{ content: { color: "#cf1322" } }} />
          </Card>
        </Col>
      </Row>

      <div style={{ marginTop: 24 }}>
        <Card title="Recent Activity" variant="borderless">
          <Table dataSource={data?.recentUsers} columns={columns} pagination={false} rowKey="id" />
        </Card>
      </div>
    </div>
  );
}
