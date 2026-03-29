import { Descriptions, Card, Avatar, Typography } from "antd";
import { UserOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function Profile() {
  return (
    <Card style={{ maxWidth: 800, margin: "0 auto", marginTop: 24 }}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <Avatar size={100} icon={<UserOutlined />} style={{ backgroundColor: "#1890ff" }} />
        <Title level={4} style={{ marginTop: 16 }}>Admin User</Title>
      </div>
      
      <Descriptions title="User Info" bordered column={1}>
        <Descriptions.Item label="Username">admin</Descriptions.Item>
        <Descriptions.Item label="Email">admin@react-engineering.com</Descriptions.Item>
        <Descriptions.Item label="Role">Administrator</Descriptions.Item>
        <Descriptions.Item label="Status">Active</Descriptions.Item>
        <Descriptions.Item label="Joined">2026-03-19</Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
