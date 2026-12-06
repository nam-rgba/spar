import { dishCategoryApi } from "@/api/dish-category.api";
import type { ModalMode, ModalOpenConfig } from "@/types/base.type";
import type {
  DishCateCreate,
  DishCategory,
} from "@/types/dish-category.dto";
import { requiredRule } from "@/utils/form";
import { Form, Input, Modal } from "antd";
import { useImperativeHandle, useState } from "react";

export interface DishCategoryModalActions {
  open: (config?: ModalOpenConfig<DishCategory>) => void;
}

interface DishCategoryModalProps {
  refresh?: () => void;
  ref?: React.Ref<DishCategoryModalActions>;
}

type DishCategoryForm = Pick<DishCategory, "name">;

export const DishCategoryModal = ({
  ref,
  refresh,
}: DishCategoryModalProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<ModalMode>("create");
  const [category, setCategory] = useState<DishCategory>();
  const [form] = Form.useForm<DishCategoryForm>();

  useImperativeHandle(
    ref,
    () => ({
      open: (config) => {
        setMode(config?.mode ?? "create");
        setCategory(config?.data);
        setOpen(true);
        if (config?.data) {
          form.setFieldsValue({ name: config.data.name });
        } else {
          form.resetFields();
        }
      },
    }),
    [form],
  );

  const clear = () => {
    form.resetFields();
    setCategory(undefined);
    setOpen(false);
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      setLoading(true);
      const { name } = form.getFieldsValue();

      if (mode === "create") {
        const payload: DishCateCreate = { dishCategory: { name } };
        await dishCategoryApi.create(payload);
      } else if (mode === "update" && category) {
        await dishCategoryApi.update(category.id, { name });
      }

      clear();
      refresh?.();
    } catch (error) {
      console.error("Error submitting dish category form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      destroyOnHidden
      open={open}
      onCancel={clear}
      title={
        mode === "update"
          ? "Cập nhật danh mục món ăn"
          : "Thêm mới danh mục món ăn"
      }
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
        <Form.Item label="Tên danh mục" name="name" rules={requiredRule}>
          <Input placeholder="Tên danh mục món ăn" maxLength={255} />
        </Form.Item>
      </Form>
    </Modal>
  );
};
