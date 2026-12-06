import { loginSchema, type LoginSchemaType } from "@/schema/auth.schema";
import "./Form.scss";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";
import { authApi } from "@/api/auth.api";
import { useCookie } from "@/hooks/logic/useCookie";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAppDispatch } from "@/store/hook";
import { loginSuccess } from "@/store/slices/auth.reducer";
import { alert } from "@/provider/AlertService";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { Button, Form, Input } from "antd";
import { Logo } from "@/components/common/Logo";

const LoginForm = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  // state for loading
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [form] = Form.useForm<LoginSchemaType>();

  // function to submit
  const onSubmit = async (data: LoginSchemaType) => {
    const parsedData = loginSchema.safeParse(data);

    if (!parsedData.success) {
      form.setFields(
        parsedData.error.issues.map((issue) => ({
          name: issue.path[0] as keyof LoginSchemaType,
          errors: [issue.message],
        })),
      );
      return;
    }

    try {
      setIsLoading(true);
      const response = await authApi.login(parsedData.data);
      if (response) {
        if (response.data.sentSuccess && !response.data.user.isVerify) {
          navigate("/email-sent");
        } else {
          dispatch(
            loginSuccess({
              user: response.data.user,
              isAuthenticated: !!response.data.token,
              accessToken: response.data.token?.accessToken,
            }),
          );
          navigate("/app/dashboard");
        }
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
        <p className="">Đăng nhập để tiếp tục</p>
      </div>

      {/* section form */}
      <Form
        form={form}
        layout="vertical"
        className="mt-6 gap-4"
        onFinish={onSubmit}
      >
        <Button
          htmlType="button"
          icon={
            isGoogleLoading ? (
              <AiOutlineLoading3Quarters size={22} className="animate-spin" />
            ) : (
              <FcGoogle size={22} />
            )
          }
          className="mb-6 w-full font-normal!"
          disabled={isGoogleLoading}
          onClick={async () => {
            try {
              setIsGoogleLoading(true);
              const response = await authApi.getGoogleAuthUrl();
              window.location.href = response.metadata.url;
            } catch {
              alert("Không thể kết nối Google", "error");
              setIsGoogleLoading(false);
            }
          }}
        >
          {isGoogleLoading ? "Redirecting..." : "Đăng nhập bằng Google"}
        </Button>

        <Form.Item className="form-group" label="Email" name="email">
          <Input placeholder="youremail@domain.com" />
        </Form.Item>

        <Form.Item className="form-group" label="Password" name="password">
          <div className="form-label-group">
            {/* <button
              type="button"
              tabIndex={-1}
              className="text-blue-600 hover:underline text-sm"
              onClick={() =>
                alert("Tính năng đang được phát triển", "Thông báo", "info")
              }
            >
              Forgot password?
            </button> */}
            <Input.Password placeholder="********" />
          </div>
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          className="mt-4 w-full"
          loading={isLoading}
        >
          {isLoading ? "Logging in..." : "Login"}
        </Button>
      </Form>

      <div className="text-sm text-gray-400 mt-3 w-full text-center">
        Don't have an account?{" "}
        <Link to="/register" className="text-blue-600 font-medium">
          Register
        </Link>
      </div>
    </div>
  );
};

export default LoginForm;
