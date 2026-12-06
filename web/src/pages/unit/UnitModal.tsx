import { unitApi } from "@/api/unit.api";
import type { UnitCreate, UnitForm } from "@/types/unit";
import { requiredRule } from "@/utils/form";
import { Form, Input, InputNumber, Modal } from "antd";
import { useImperativeHandle, useState } from "react";

export interface UnitModalActions {
  open: () => void;
}

interface UnitModalProps {
  refresh?: () => void;
  ref?: React.Ref<UnitModalActions>;
}

export const UnitModal = ({ ref, refresh }: UnitModalProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form] = Form.useForm<UnitForm>();

  useImperativeHandle(ref, () => ({ open: () => setOpen(true) }), []);

  const getPayload = (): UnitCreate => {
    const values = form.getFieldsValue();
    return {
      unit: {
        name: values.name,
        conversion_gram: values.conversion_gram,
      },
    };
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const payload = getPayload();
      await unitApi.create(payload);
      form.resetFields();
      setOpen(false);
      refresh?.();
    } catch (error) {
      console.error("Error submitting unit form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      destroyOnHidden
      open={open}
      onCancel={() => {
        form.resetFields();
        setOpen(false);
      }}
      title="Thêm mới đơn vị tính"
      confirmLoading={loading}
      okButtonProps={{
        className: "btn--primary",
      }}
      cancelButtonProps={{
        className: "btn--secondary",
      }}
      onOk={handleSubmit}
      styles={{
        mask: {
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(8px)",
        },
      }}
    >
      <Form form={form} layout="vertical">
        <Form.Item label="Tên đơn vị" name="name" rules={requiredRule}>
          <Input placeholder="Tên đơn vị" />
        </Form.Item>
        <Form.Item
          label="Quy đổi (gram)"
          name="conversion_gram"
          rules={requiredRule}
        >
          <InputNumber
            min={0}
            controls={false}
            className="w-full!"
            placeholder="Quy đổi theo gram"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};
