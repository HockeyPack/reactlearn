import { useRouteError } from "react-router-dom";
import { Result, Button } from "antd";

export default function ErrorPage() {
  const error = useRouteError() as any;
  console.error(error);

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <Result
        status={error?.status || "error"}
        title={error?.status || "Oops!"}
        subTitle={error?.statusText || error?.message || "Sorry, an unexpected error has occurred."}
        extra={[
          <Button type="primary" key="console" href="/">
            Back Home
          </Button>,
        ]}
      />
    </div>
  );
}
