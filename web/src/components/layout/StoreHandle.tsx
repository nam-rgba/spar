import { useAppDispatch, useAppSelector } from "@/store/hook";
import { useStore } from "../../hooks/data/useStore";
import { Dropdown, Modal, Form, Input, message } from "antd";
import type { Store } from "@/types/store.dto";
import { requiredRule } from "@/utils/form";
import { useEffect, useState } from "react";
import { storeApi } from "@/api/store.api";
import { setSelectedStore } from "@/store/slices/store.reducer";
import { ChevronDown } from "lucide-react";

interface StoreForm extends Store {}

export const StoreHandle = () => {
  const { data, isLoading, refetch } = useStore();
  const [form] = Form.useForm<StoreForm>();
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();
  const currentStore = useAppSelector((state) => state.store.selected);

  const menuItems = data?.map((store) => ({
    key: store.id,
    label: store.name,
  }));

  const closeModal = () => {
    form.resetFields();
    setLoading(false);
  };

  const handleSelectStore = (e: any) => {
    dispatch(setSelectedStore(data.find((store) => store.id == e.key) || null));
    //reload page after select store
    window.location.reload();
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await form.validateFields();
      const formData = form.getFieldsValue();
      const newStore: StoreForm = {
        ...formData,
      };

      await storeApi.create(newStore);
      // fetch lại danh sách cửa hàng sau khi tạo mới
      refetch();

      closeModal();
    } catch (error) {
      console.log("error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (data.length > 0 && !currentStore) {
      dispatch(setSelectedStore(data[0]));
    }
  }, [data, currentStore, dispatch]);

  if (data.length < 1 && !isLoading) {
    return (
      <Modal
        mask={true}
        open
        styles={{
          mask: {
            backdropFilter: "blur(2px)",
            WebkitBackdropFilter: "blur(8px)",
          },
        }}
        title={"Tạo cửa hàng mới"}
        onOk={handleSubmit}
        cancelButtonProps={{
          hidden: true,
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item name={"name"} label={"Tên cửa hàng"} rules={requiredRule}>
            <Input placeholder="Phờ bò CN1" />
          </Form.Item>
          <Form.Item name={"address"} label={"Địa chỉ"} rules={requiredRule}>
            <Input placeholder="19 Nguyễn Hữu Thọ, ..." />
          </Form.Item>
        </Form>
      </Modal>
    );
  }

  return (
    <Dropdown
      menu={{ items: menuItems, onClick: handleSelectStore }}
      trigger={["click"]}
      placement="topRight"
      arrow
      className="w-full"
    >
      {currentStore ? (
        <div className="w-full flex text-sm items-center justify-between px-4 cursor-pointer">
          <span className="text-primary">{currentStore.name}</span>
          <ChevronDown size={20} />
        </div>
      ) : (
        "Chưa chọn cửa hàng"
      )}
    </Dropdown>
  );
};
