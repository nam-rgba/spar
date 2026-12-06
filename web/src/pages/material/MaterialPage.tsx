import { DataPageLayout } from "@/components/page/DataPageLayout";
import { DataTable } from "@/components/page/Table";
import { TitleAndAction } from "@/components/page/TitleAndAction";
import { useMaterial } from "@/hooks/data/useMaterial";
import type { Material, MaterialQuery } from "@/types/material.dto";
import { Table } from "antd";
import { useRef, useState } from "react";
import { MaterialModal, type MaterialModalActions } from "./MaterialModal";

const { Column } = Table;

export const MaterialPage = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const modalRef = useRef<MaterialModalActions>(null);
  const hook = useMaterial({ page: 1, limit: 10 });
  const { data: materials, refetch } = hook;

  return (
    <div className="page-container">
      <TitleAndAction
        title="Vật tư"
        subTitle="Trang quản lý vật tư cho cửa hàng"
        onAddNew={() => modalRef.current?.open({ mode: "create" })}
      />
      <DataPageLayout<Material, MaterialQuery> hook={hook}>
        <DataTable<Material>
          dataSource={materials}
          selected={selectedRowKeys}
          onSelectedChange={setSelectedRowKeys}
        >
          <Column title="Tên" dataIndex="name" key="name" />
          <Column title="" key="action" width={80} />
        </DataTable>
      </DataPageLayout>
      <MaterialModal ref={modalRef} refresh={refetch} />
    </div>
  );
};
