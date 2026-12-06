import { ingredientApi } from "@/api/ingredient.api";
import { unitApi } from "@/api/unit.api";
import { ApiSelector } from "@/components/common/Selector/ApiSelector";
import { IPNumber } from "@/components/form/InputNumber";
import type { ModalMode, ModalOpenConfig } from "@/types/base.type";
import type { Ingredient } from "@/types/ingredient.dto";
import { requiredRule } from "@/utils/form";
import { Form, Input, Modal } from "antd";
import { useImperativeHandle, useState } from "react";

export interface IngredientModalActions {
  open: (cf: ModalOpenConfig<Ingredient>) => void;
}

interface IngredientModalProps {
  refresh?: () => void;
  ref?: React.Ref<IngredientModalActions>;
}

interface IngredientForm extends Ingredient {
  unitId: number;
}

export const IngredientModal = ({ ref, refresh }: IngredientModalProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<ModalMode>("create");
  const [data, setData] = useState<Ingredient | undefined>();

  const [form] = Form.useForm<IngredientForm>();

  useImperativeHandle<IngredientModalActions, IngredientModalActions>(
    ref,
    () => ({
      open: ({ mode, data }) => {
        setOpen(true);
        setMode(mode);
        setData(data);
        if (data) {
          form.setFieldsValue({
            ...data,
            unitId: data.unit?.id,
          });
        }
      },
    }),
    [],
  );

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      const values = await form.getFieldsValue(true);
      setLoading(true);
      const payload = {
        ingredient: {
          ...values,
        },
      };

      if (mode === "create") {
        await ingredientApi.create(payload);
      } else if (mode === "update") {
        await ingredientApi.update(values.id, payload);
      }
      handleClose();
    } catch (error) {
      console.error("Error submitting ingredient form:", error);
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
      title="Thêm mới nguyên liệu"
      okButtonProps={{
        className: "btn--primary",
      }}
      cancelButtonProps={{
        className: "btn--secondary",
      }}
      mask={true}
      styles={{
        mask: {
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(8px)",
        },
      }}
      onOk={handleSubmit}
      loading={loading}
      confirmLoading={loading}
    >
      <Form form={form} layout="vertical">
        <Form.Item hidden name={"id"} />

        <Form.Item label="Tên nguyên liệu" name="name" rules={requiredRule}>
          <Input placeholder="Tên nguyên liệu" />
        </Form.Item>
        <Form.Item label="Đơn vị tính" name="unitId" rules={requiredRule}>
          <ApiSelector
            api={unitApi.findAll}
            dataField="units"
            query={{
              page: 1,
              limit: 100,
            }}
            valueField="id"
            labelField="name"
          />
        </Form.Item>
        <Form.Item label="Giá nhập" name="price" rules={requiredRule}>
          <IPNumber placeholder="Giá nhập" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
