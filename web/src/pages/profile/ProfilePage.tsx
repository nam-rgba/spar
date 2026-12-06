import { useCallback, useEffect, useState } from "react";
import { userApi } from "@/api/user.api";
import { Avatar, Button, Card, Form, Input, Typography } from "antd";
import { alert } from "@/provider/AlertService";
import { authApi } from "@/api/auth.api";

export interface ProfileFormValues {
  name: string;
  email: string;
  phone?: string;
  avatar?: string | null;
}

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingProfile, setIsFetchingProfile] = useState(false);
  const [form] = Form.useForm<ProfileFormValues>();
  const avatar = Form.useWatch("avatar", form);

  const getProfileData = useCallback(async () => {
    try {
      setIsFetchingProfile(true);
      const { data } = await authApi.profile();
      form.setFieldsValue({
        ...data,
      });
    } finally {
      setIsFetchingProfile(false);
    }
  }, [form]);

  useEffect(() => {
    void getProfileData();
  }, [getProfileData]);

  const onSubmit = async (data: ProfileFormValues) => {
    try {
      setIsLoading(true);
      await userApi.updateProfile(data);
      alert("Profile updated successfully", "success");
    } catch {
      alert("Cannot update profile", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 text-xs space-y-6">
      <Card className="shadow-lg border border-slate-200">
        <div className="flex items-center gap-4 mb-6">
          <Avatar size={64} src={avatar || undefined}>
            NA
          </Avatar>
          <div>
            <Typography.Title level={5} style={{ margin: 0 }}>
              My Profile
            </Typography.Title>
            <Typography.Text type="secondary">
              Update your basic information
            </Typography.Text>
          </div>
        </div>
        <Form
          form={form}
          layout="vertical"
          onFinish={onSubmit}
          disabled={isFetchingProfile}
        >
          <Form.Item label="Avatar URL" name="avatar">
            <Input placeholder="https://example.com/avatar.png" />
          </Form.Item>

          <Form.Item
            label="Full name"
            name="name"
            rules={[
              { required: true, message: "Please enter your full name" },
              { min: 2, message: "Name is too short" },
            ]}
          >
            <Input placeholder="Enter your full name" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter email" },
              { type: "email", message: "Invalid email" },
            ]}
          >
            <Input placeholder="example@gmail.com" type="email" />
          </Form.Item>

          <Form.Item label="Phone" name="phone">
            <Input placeholder="Phone number" />
          </Form.Item>

          <div className="mt-6">
            <Button
              htmlType="submit"
              type="primary"
              loading={isLoading}
              className="cursor-pointer"
            >
              Save changes
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
