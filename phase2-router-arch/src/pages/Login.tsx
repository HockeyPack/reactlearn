import { useActionData, useNavigation, useSubmit } from "react-router-dom";
import { Form, Button, Input, Card, Typography, Alert } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function Login() {
  const submit = useSubmit();
  const navigation = useNavigation();
  const actionData = useActionData() as { error?: string } | undefined;
  
  const isSubmitting = navigation.state === "submitting";

  const onFinish = (values: any) => {
    // We use React Router's submit to trigger the route action
    submit(values, { method: "post" });
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f0f2f5" }}>
      <Card style={{ width: 400, boxShadow: "0 4px 12px rgba(0,0,0,0.1)", borderRadius: 8 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Title level={3}>React Engineering</Title>
          <p>Phase 2: Router & Architecture</p>
        </div>
        
        {actionData?.error && (
          <Alert message={actionData.error} type="error" showIcon style={{ marginBottom: 24 }} />
        )}

        <Form
          name="login_form"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: "Please input your Username!" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Username (admin)" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please input your Password!" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Password (admin)" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: "100%" }} loading={isSubmitting}>
              Log in
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
