import { DataPageLayout } from "@/components/page/DataPageLayout";
import { DataTable } from "@/components/page/Table";
import { TitleAndAction } from "@/components/page/TitleAndAction";
import { useDish } from "@/hooks/data/useDish";
import { Table } from "antd";
import { use, useEffect, useRef, useState } from "react";
import { DishModal, type DishModalActions } from "./DishModal";
import type { Dish } from "@/types/dish.type";
import { useNavigate, useSearchParams } from "react-router";

const { Column } = Table;

export const DishPage = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const modalRef = useRef<DishModalActions>(null);
  const param = useSearchParams()[0];

  const nav = useNavigate();

  const hook = useDish({
    page: 1,
    limit: 10,
  });

  const { data: dishs } = hook;

  useEffect(() => {
    hook.refetch();
  }, []);

  return (
    <div className="page-container">
      <TitleAndAction
        title="Món ăn"
        subTitle="Quản lý danh sách các món ăn"
        onAddNew={() => nav("../create")}
      />
      <DataPageLayout<Dish, any> hook={hook}>
        <DataTable<Dish>
          dataSource={dishs}
          selected={selectedRowKeys}
          onSelectedChange={setSelectedRowKeys}
        >
          <Column title="Tên" dataIndex="name" key="name" />
          <Column title="" key="action" width={80} />
        </DataTable>
      </DataPageLayout>

      <DishModal ref={modalRef} />
    </div>
  );
};
