import { dishApi } from "@/api/dish.api";
import { IPNumber } from "@/components/form/InputNumber";
import Section from "@/components/layout/Section";
import { TitleAndAction } from "@/components/page/TitleAndAction";
import { requiredRule } from "@/utils/form";
import { Col, Form, Input, Row } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router";

export const DishDetailPage = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const nav = useNavigate();

  const getPalyoad = () => {
    const values = form.getFieldsValue();
    return {
      dish: {
        name: values.name,
        price: values.price,
      },
    };
  };

  const handleSave = async () => {
    // Handle save logic here
    try {
      setLoading(true);
      await form.validateFields();
      const payload = getPalyoad();
      await dishApi.create(payload);
      nav("../listing");
    } catch (error) {
      console.error("Error saving dish:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = () => {
    // Handle save draft logic here
  };

  const handleCancel = () => {
    // Handle cancel logic here
  };

  return (
    <div className="page-container">
      <TitleAndAction
        title="Tạo mới món ăn"
        subTitle="Tạo mới món ăn"
        onSave={handleSave}
        onSaveDraft={handleSaveDraft}
        onCancel={handleCancel}
        loading={loading}
      />
      <Form layout="vertical" form={form}>
        <div className="form-layout">
          <Section title="Thông tin món ăn">
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item label="Tên món ăn" name="name" rules={requiredRule}>
                  <Input placeholder="Nhập tên món ăn" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Giá tiền" name="price" rules={requiredRule}>
                  <IPNumber placeholder="Nhập giá tiền" />
                </Form.Item>
              </Col>
            </Row>
          </Section>
        </div>
      </Form>
    </div>
  );
};
