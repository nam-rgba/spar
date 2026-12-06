import { type RegisterSchemaType } from "@/schema/auth.schema";
import "./Form.scss";
import { Link, useNavigate } from "react-router";
import { authApi } from "@/api/auth.api";
import { useState } from "react";
import { Button, Form, Input } from "antd";
import { emailValidate } from "@/utils/form";
import { Logo } from "@/components/common/Logo";

const RegisterForm = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<RegisterSchemaType>();
  const [isLoading, setIsLoading] = useState(false);

  // function to submit
  const onSubmit = async (data: RegisterSchemaType) => {
    await form.validateFields();

    try {
      setIsLoading(true);
      const response = await authApi.register({
        email: data.email,
        password: data.password,
      });
      if (response) {
        navigate("/email-sent");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-container">
      {/* section logo */}
      <div className="flex justify-center mb-2">
        <Logo />
      </div>

      {/* section intro */}
      <div className="text-center text-gray-300 text-sm mb-3">
        <p className="">Đăng ký để sử dụng</p>
      </div>
      {/* section form */}
      <Form form={form} layout="vertical" className="mt-6" onFinish={onSubmit}>
        <Form.Item
          className="form-group"
          label="Email"
          name="email"
          validateTrigger="submit"
          rules={[
            {
              required: true,
              message: "Vui lòng nhập email!",
            },
            {
              validator: emailValidate,
            },
          ]}
        >
          <Input placeholder="youremail@domain.com" />
        </Form.Item>

        <Form.Item
          className="form-group"
          label="Mật khẩu"
          name="password"
          validateTrigger="onSubmit"
        >
          <Input.Password placeholder="********" />
        </Form.Item>

        <Form.Item
          className="form-group"
          label="Xác nhận mật khẩu"
          name="confirmPassword"
          validateTrigger="onSubmit"
        >
          <Input.Password placeholder="********" />
        </Form.Item>

        <Button
          className="mt-4 w-full"
          loading={isLoading}
          type="primary"
          htmlType="submit"
        >
          {isLoading ? "Creating account..." : "Create Account"}
        </Button>
      </Form>

      <div className="text-sm text-gray-400 mt-3 w-full text-center">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 font-medium">
          Login
        </Link>
      </div>
    </div>
  );
};

export default RegisterForm;
