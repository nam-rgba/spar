import { dishCategoryApi } from "@/api/dish-category.api";
import { DataPageLayout } from "@/components/page/DataPageLayout";
import { DataTable } from "@/components/page/Table";
import { TitleAndAction } from "@/components/page/TitleAndAction";
import { useDishCategory } from "@/hooks/data/useDishCategory";
import type {
  DishCateQuery,
  DishCategory,
} from "@/types/dish-category.dto";
import { Button, Popconfirm, Table } from "antd";
import { Pencil, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import {
  DishCategoryModal,
  type DishCategoryModalActions,
} from "./DishCategoryModal";

const { Column } = Table;

export const DishCategoryPage = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const modalRef = useRef<DishCategoryModalActions>(null);
  const hook = useDishCategory({ page: 1, limit: 10 });
  const { data: categories } = hook;

  const handleDelete = async (id: number) => {
    try {
      await dishCategoryApi.delete(id);
      await hook.refetch();
    } catch (error) {
      console.error("Error deleting dish category:", error);
    }
  };

  return (
    <div className="page-container">
      <TitleAndAction
        title="Danh mục món ăn"
        subTitle="Trang quản lý danh mục món ăn"
        onAddNew={() => modalRef.current?.open()}
      />
      <DataPageLayout<DishCategory, DishCateQuery> hook={hook}>
        <DataTable<DishCategory>
          dataSource={categories}
          selected={selectedRowKeys}
          onSelectedChange={setSelectedRowKeys}
        >
          <Column title="Tên danh mục" dataIndex="name" key="name" />
          <Column
            title=""
            key="action"
            width={110}
            render={(_: unknown, record: DishCategory) => (
              <div className="flex gap-1">
                <Button
                  type="text"
                  icon={<Pencil size={16} />}
                  aria-label={`Sửa ${record.name}`}
                  onClick={() =>
                    modalRef.current?.open({
                      mode: "update",
                      data: record,
                    })
                  }
                />
                <Popconfirm
                  title="Xóa danh mục này?"
                  description="Dữ liệu đã xóa không thể khôi phục."
                  onConfirm={() => handleDelete(record.id)}
                  okText="Xóa"
                  cancelText="Hủy"
                >
                  <Button
                    type="text"
                    danger
                    icon={<Trash2 size={16} />}
                    aria-label={`Xóa ${record.name}`}
                  />
                </Popconfirm>
              </div>
            )}
          />
        </DataTable>
      </DataPageLayout>
      <DishCategoryModal ref={modalRef} refresh={() => hook.refetch()} />
    </div>
  );
};
