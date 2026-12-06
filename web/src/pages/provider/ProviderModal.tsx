import { providerApi } from "@/api/provider.api";
import type { ModalMode, ModalOpenConfig } from "@/types/base.type";
import type {
  Provider,
  ProviderCreate,
} from "@/types/provider.dto";
import { requiredRule } from "@/utils/form";
import { Form, Input, Modal } from "antd";
import { useImperativeHandle, useState } from "react";

export interface ProviderModalActions {
  open: (config?: ModalOpenConfig<Provider>) => void;
}

interface ProviderModalProps {
  refresh?: () => void;
  ref?: React.Ref<ProviderModalActions>;
}

type ProviderForm = Omit<Provider, "id">;

export const ProviderModal = ({ ref, refresh }: ProviderModalProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<ModalMode>("create");
  const [provider, setProvider] = useState<Provider>();
  const [form] = Form.useForm<ProviderForm>();

  useImperativeHandle(
    ref,
    () => ({
      open: (config) => {
        setMode(config?.mode ?? "create");
        setProvider(config?.data);
        setOpen(true);
        if (config?.data) {
          form.setFieldsValue(config.data);
        } else {
          form.resetFields();
        }
      },
    }),
    [form],
  );

  const getPayload = (): ProviderCreate => ({
    provider: form.getFieldsValue(),
  });

  const clear = () => {
    form.resetFields();
    setProvider(undefined);
    setOpen(false);
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await form.validateFields();
      const payload = getPayload();

      if (mode === "create") {
        await providerApi.create(payload);
      } else if (mode === "update" && provider) {
        await providerApi.update(provider.id, payload);
      }

      clear();
      refresh?.();
    } catch (error) {
      console.error("Error submitting provider form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      destroyOnHidden
      open={open}
      onCancel={clear}
      title={mode === "update" ? "Cập nhật nhà cung cấp" : "Thêm mới nhà cung cấp"}
      confirmLoading={loading}
      okButtonProps={{ className: "btn--primary" }}
      cancelButtonProps={{ className: "btn--secondary" }}
      onOk={handleSubmit}
      styles={{
        mask: {
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(8px)",
        },
      }}
    >
      <Form form={form} layout="vertical">
        <Form.Item label="Tên nhà cung cấp" name="name" rules={requiredRule}>
          <Input placeholder="Tên nhà cung cấp" />
        </Form.Item>
        <Form.Item label="Người liên hệ" name="contactName">
          <Input placeholder="Tên người liên hệ" />
        </Form.Item>
        <Form.Item label="Số điện thoại" name="phone">
          <Input placeholder="Số điện thoại" />
        </Form.Item>
        <Form.Item label="Email" name="email">
          <Input type="email" placeholder="Email" />
        </Form.Item>
        <Form.Item label="Địa chỉ" name="address">
          <Input placeholder="Địa chỉ" />
        </Form.Item>
        <Form.Item label="Mô tả" name="description">
          <Input.TextArea placeholder="Mô tả nhà cung cấp" rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  );
};
