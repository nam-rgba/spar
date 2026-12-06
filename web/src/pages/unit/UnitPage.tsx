import { DataPageLayout } from "@/components/page/DataPageLayout";
import { DataTable } from "@/components/page/Table";
import { TitleAndAction } from "@/components/page/TitleAndAction";
import { useUnit } from "@/hooks/data/useUnit";
import type { Unit, UnitQuery } from "@/types/unit";
import { Table } from "antd";
import { useRef, useState } from "react";
import { UnitModal, type UnitModalActions } from "./UnitModal";

const { Column } = Table;

export const UnitPage = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const modalRef = useRef<UnitModalActions>(null);

  const hook = useUnit({
    page: 1,
    limit: 10,
  });

  const { data: units } = hook;

  return (
    <div className="page-container">
      <TitleAndAction
        title="Đơn vị tính"
        subTitle="Trang quản lý đơn vị tính cho nguyên liệu"
        onAddNew={() => modalRef.current?.open?.()}
      />
      <DataPageLayout<Unit, UnitQuery> hook={hook}>
        <DataTable<Unit>
          dataSource={units}
          selected={selectedRowKeys}
          onSelectedChange={setSelectedRowKeys}
        >
          <Column title="Tên" dataIndex="name" key="name" />
          <Column
            title="Quy đổi (gram)"
            dataIndex="conversion_gram"
            key="conversion_gram"
          />
          <Column title="" key="action" width={80} />
        </DataTable>
      </DataPageLayout>

      <UnitModal ref={modalRef} refresh={() => hook.refetch()} />
    </div>
  );
};
