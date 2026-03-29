import { Link, Outlet, useNavigate, useNavigation } from "react-router-dom";
import { Layout, Menu, Button, Spin, theme } from "antd";
import { authProvider } from "../utils/auth";
import { DashboardOutlined, UserOutlined, LogoutOutlined } from "@ant-design/icons";

const { Header, Content, Sider } = Layout;

export default function RootLayout() {
  const navigation = useNavigation();
  const navigate = useNavigate();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const handleLogout = () => {
    authProvider.signout(() => {
      navigate("/login");
    });
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div className="demo-logo-vertical" style={{ height: "32px", margin: "16px", background: "rgba(255, 255, 255, 0.2)", borderRadius: "6px" }} />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={[
            {
              key: "1",
              icon: <DashboardOutlined />,
              label: <Link to="/dashboard">Dashboard</Link>,
            },
            {
              key: "2",
              icon: <UserOutlined />,
              label: <Link to="/profile">Profile</Link>,
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: "0 16px", background: colorBgContainer, display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
          <Button type="text" icon={<LogoutOutlined />} onClick={handleLogout}>
            Logout
          </Button>
        </Header>
        <Content style={{ margin: "24px 16px 0" }}>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {navigation.state === "loading" ? (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
                <Spin size="large" />
              </div>
            ) : (
              <Outlet />
            )}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
