import { materialApi } from "@/api/material.api";
import { unitApi } from "@/api/unit.api";
import { ApiSelector } from "@/components/common/Selector/ApiSelector";
import { IPNumber } from "@/components/form/InputNumber";
import type { ModalMode, ModalOpenConfig } from "@/types/base.type";
import type { Material } from "@/types/material.dto";
import { requiredRule } from "@/utils/form";
import { Form, Input, Modal } from "antd";
import { useImperativeHandle, useState } from "react";

export interface MaterialModalActions {
  open: (config: ModalOpenConfig<Material>) => void;
}

interface MaterialModalProps {
  refresh?: () => void;
  ref?: React.Ref<MaterialModalActions>;
}

interface MaterialForm extends Material {
  unitId: number;
}

export const MaterialModal = ({ ref, refresh }: MaterialModalProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<ModalMode>("create");
  const [form] = Form.useForm<MaterialForm>();

  useImperativeHandle(
    ref,
    () => ({
      open: ({ mode: nextMode, data }) => {
        setOpen(true);
        setMode(nextMode);
        if (data) {
          form.setFieldsValue({ ...data, unitId: data.unit?.id });
        }
      },
    }),
    [form],
  );

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      const values = await form.getFieldsValue(true);
      setLoading(true);
      const payload = { material: values };

      if (mode === "create") {
        await materialApi.create(payload);
      } else if (mode === "update") {
        await materialApi.update(values.id, payload);
      }
      handleClose();
    } catch (error) {
      console.error("Error submitting material form:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
    refresh?.();
  };

  return (
    <Modal
      destroyOnHidden
      open={open}
      onCancel={handleClose}
      title="Thêm mới vật tư"
      onOk={handleSubmit}
      loading={loading}
      confirmLoading={loading}
      okButtonProps={{ className: "btn--primary" }}
      cancelButtonProps={{ className: "btn--secondary" }}
      styles={{
        mask: {
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(8px)",
        },
      }}
    >
      <Form form={form} layout="vertical">
        <Form.Item hidden name="id" />
        <Form.Item label="Tên vật tư" name="name" rules={requiredRule}>
          <Input placeholder="Tên vật tư" />
        </Form.Item>
        <Form.Item label="Đơn vị tính" name="unitId">
          <ApiSelector
            api={unitApi.findAll}
            dataField="units"
            query={{ page: 1, limit: 100 }}
            valueField="id"
            labelField="name"
          />
        </Form.Item>
        <Form.Item label="Giá nhập" name="price">
          <IPNumber placeholder="Giá nhập" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
