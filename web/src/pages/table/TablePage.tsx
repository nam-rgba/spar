import { tableApi } from "@/api/table.api";
import { DataPageLayout } from "@/components/page/DataPageLayout";
import { DataTable } from "@/components/page/Table";
import { TitleAndAction } from "@/components/page/TitleAndAction";
import { useTable } from "@/hooks/data/useTable";
import type { Table as TableRecord, TableQuery } from "@/types/table.type";
import { Button, Popconfirm, Table } from "antd";
import { Pencil, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { TableModal, type TableModalActions } from "./TableModal";

const { Column } = Table;

export const TablePage = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const modalRef = useRef<TableModalActions>(null);
  const hook = useTable({ page: 1, limit: 10 });
  const { data: tables } = hook;

  const handleDelete = async (id: number) => {
    try {
      await tableApi.delete(id);
      await hook.refetch();
    } catch (error) {
      console.error("Error deleting table:", error);
    }
  };

  return (
    <div className="page-container">
      <TitleAndAction
        title="Bàn"
        subTitle="Trang quản lý bàn trong cửa hàng"
        onAddNew={() => modalRef.current?.open()}
      />
      <DataPageLayout<TableRecord, TableQuery> hook={hook}>
        <DataTable<TableRecord>
          dataSource={tables}
          selected={selectedRowKeys}
          onSelectedChange={setSelectedRowKeys}
        >
          <Column title="Tên bàn" dataIndex="name" key="name" />
          <Column title="Sức chứa" dataIndex="capacity" key="capacity" />
          <Column title="Tầng" dataIndex="floor" key="floor" />
          <Column
            title=""
            key="action"
            width={110}
            render={(_: unknown, record: TableRecord) => (
              <div className="flex gap-1">
                <Button
                  type="text"
                  icon={<Pencil size={16} />}
                  aria-label={`Sửa ${record.name}`}
                  onClick={() =>
                    modalRef.current?.open({ mode: "update", data: record })
                  }
                />
                <Popconfirm
                  title="Xóa bàn này?"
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
      <TableModal ref={modalRef} refresh={() => hook.refetch()} />
    </div>
  );
};
