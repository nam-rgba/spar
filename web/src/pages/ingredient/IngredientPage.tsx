import { DataPageLayout } from "@/components/page/DataPageLayout";
import { DataTable } from "@/components/page/Table";
import { TitleAndAction } from "@/components/page/TitleAndAction";
import { useIngredient } from "@/hooks/data/useIngredient";
import type { Ingredient, IngredientQuery } from "@/types/ingredient.dto";
import { Table } from "antd";
import { useRef, useState } from "react";
import {
  IngredientModal,
  type IngredientModalActions,
} from "./IngredientModal";

const { Column } = Table;

export const IngredientPage = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const modalRef = useRef<IngredientModalActions>(null);

  const hook = useIngredient({
    page: 1,
    limit: 10,
  });

  const { data: ingredients, refetch } = hook;

  return (
    <div className="page-container">
      <TitleAndAction
        title="Nguyên liệu"
        subTitle="Trang quản lý nguyên liệu cho món ăn"
        onAddNew={() =>
          modalRef.current?.open?.({
            mode: "create",
          })
        }
      />
      <DataPageLayout<Ingredient, IngredientQuery> hook={hook}>
        <DataTable<Ingredient>
          dataSource={ingredients}
          selected={selectedRowKeys}
          onSelectedChange={setSelectedRowKeys}
        >
          <Column title="Tên" dataIndex="name" key="name" />
          <Column title="" key="action" width={80} />
        </DataTable>
      </DataPageLayout>

      <IngredientModal ref={modalRef} refresh={refetch} />
    </div>
  );
};
