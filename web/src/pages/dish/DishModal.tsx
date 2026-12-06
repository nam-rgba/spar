import { dishApi } from "@/api/dish.api";
import type { ModalMode, ModalOpenConfig } from "@/types/base.type";
import type { Dish } from "@/types/dish.type";
import { requiredRule } from "@/utils/form";
import { Form, Input, InputNumber, Modal, Select } from "antd";
import { useImperativeHandle, useState } from "react";

export interface DishModalActions {
  open: (cf: ModalOpenConfig<Dish>) => void;
}

interface DishModalProps {
  refresh?: () => void;
  ref?: React.Ref<DishModalActions>;
}

interface DishForm extends Dish {
  unitId: number;
}

export const DishModal = ({ ref }: DishModalProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<ModalMode>("create");
  const [dish, setDish] = useState<Dish | undefined>();

  const [form] = Form.useForm<DishForm>();

  useImperativeHandle<DishModalActions, DishModalActions>(
    ref,
    () => ({
      open: (cf) => {
        setOpen(true);
        setMode(cf.mode);
        setDish(cf.data);
      },
    }),
    [],
  );

  const buildPayload = () => {
    const fv = form.getFieldsValue();
    return {
      dish: {
        ...fv,
      },
    };
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await form.validateFields();

      const payload = buildPayload();

      if (mode === "create") {
        await dishApi.create(payload);
      } else if (mode === "update" && dish?.id) {
        await dishApi.update(dish.id, payload);
      }
      clear();
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };
  const clear = () => {
    setDish(undefined);
    setOpen(false);
  };

  return (
    <Modal
      destroyOnHidden
      open={open}
      onCancel={() => setOpen(false)}
      title="Thêm mới món ăn"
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
    >
      <Form form={form} layout="vertical">
        <Form.Item label="Tên món ăn" name="name" rules={requiredRule}>
          <Input placeholder="Tên món ăn" />
        </Form.Item>
        <Form.Item label="Giá tiền" name="price" rules={requiredRule}>
          <InputNumber
            placeholder="Giá tiền"
            controls={false}
            className="w-full!"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};
