import type { FormProps } from "antd";
import { Button, Form, Input } from "antd";


export default function Register() {
    type FieldType = {
      username?: string;
      password?: string;
      remember?: boolean;
    };
    
    const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
      console.log("Success:", values);
    };
    
    const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (errorInfo) => {
      console.log("Failed:", errorInfo);
    };
  return (
        <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",  
        height: "100vh",  
        
      }}
    >
        <div>
      <Form
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{
          maxWidth: 400,
          width: "100%",
          padding: "24px",
          background: "#fff",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="Your Email"
          name="username"
          rules={[{ required: true, message: "Please input your username!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item<FieldType>
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>

         <Form.Item<FieldType>
          label="Confirm Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>


        <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
          <Button type="primary" htmlType="submit" block>
            Create an Account
          </Button>
        </Form.Item>
      </Form>
    </div>
    </div>
  )
}
