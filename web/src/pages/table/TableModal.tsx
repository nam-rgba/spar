import { tableApi } from "@/api/table.api";
import type { ModalMode, ModalOpenConfig } from "@/types/base.type";
import type { Table, TableCreate, TableForm } from "@/types/table.type";
import { requiredRule } from "@/utils/form";
import { Form, Input, InputNumber, Modal } from "antd";
import { useEffect, useImperativeHandle, useState } from "react";

export interface TableModalActions {
  open: (config?: ModalOpenConfig<Table>) => void;
}

interface TableModalProps {
  refresh?: () => void;
  ref?: React.Ref<TableModalActions>;
}

export const TableModal = ({ ref, refresh }: TableModalProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<ModalMode>("create");
  const [table, setTable] = useState<Table>();
  const [form] = Form.useForm<TableForm>();

  useImperativeHandle(
    ref,
    () => ({
      open: (config) => {
        setMode(config?.mode ?? "create");
        setTable(config?.data);
        setOpen(true);
      },
    }),
    [],
  );

  useEffect(() => {
    if (open) {
      if (table) {
        form.setFieldsValue(table);
      } else {
        form.resetFields();
      }
    }
  }, [form, open, table]);

  const getPayload = (): TableCreate => ({
    table: form.getFieldsValue(),
  });

  const clear = () => {
    form.resetFields();
    setTable(undefined);
    setOpen(false);
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await form.validateFields();
      const payload = getPayload();

      if (mode === "create") {
        await tableApi.create(payload);
      } else if (mode === "update" && table) {
        await tableApi.update(table.id, payload);
      }

      clear();
      refresh?.();
    } catch (error) {
      console.error("Error submitting table form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      destroyOnHidden
      open={open}
      onCancel={clear}
      title={mode === "update" ? "Cập nhật bàn" : "Thêm mới bàn"}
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
        <Form.Item label="Tên bàn" name="name" rules={requiredRule}>
          <Input placeholder="Tên bàn" />
        </Form.Item>
        <Form.Item label="Sức chứa" name="capacity" rules={requiredRule}>
          <InputNumber
            min={1}
            controls={false}
            className="w-full!"
            placeholder="Số người"
          />
        </Form.Item>
        <Form.Item label="Tầng" name="floor">
          <Input placeholder="Tầng của bàn" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
